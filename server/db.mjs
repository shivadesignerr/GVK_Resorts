import dns from 'dns';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

// Ensure Windows resolves MongoDB SRV records reliably
try {
  dns.setServers(['8.8.8.8', '1.1.1.1', '8.8.4.4']);
} catch {
  // Ignore fallback error
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Load environment variables from config.env or .env
function loadEnv() {
  const envFiles = [path.join(rootDir, 'config.env'), path.join(rootDir, '.env')];
  for (const envPath of envFiles) {
    if (fs.existsSync(envPath)) {
      const lines = fs.readFileSync(envPath, 'utf8').split('\n');
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx !== -1) {
          const key = trimmed.slice(0, eqIdx).trim();
          const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
          if (!process.env[key]) {
            process.env[key] = val;
          }
        }
      }
    }
  }
}
loadEnv();

const MONGODB_URI =
  process.env.MONGODB_URI ||
  'mongodb+srv://shivamudhiraj2610_db_user:shiva1275@master-application-proc.nycldq6.mongodb.net/GVKResorts?retryWrites=true&w=majority';
const DB_NAME = process.env.MONGODB_DB_NAME || 'GVKResorts';

let client = null;
let db = null;
let isConnected = false;

export async function connectDB() {
  if (isConnected && db) return db;
  try {
    if (!client) {
      client = new MongoClient(MONGODB_URI, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 8000,
      });
    }
    await client.connect();
    db = client.db(DB_NAME);
    isConnected = true;
    console.log(`[MongoDB] Connected successfully to database: ${DB_NAME}`);

    // Create indexes and seed initial data
    await initDatabase(db);
    return db;
  } catch (err) {
    console.error(`[MongoDB] Connection error:`, err.message);
    throw err;
  }
}

export function getDB() {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB() first.');
  }
  return db;
}

// Collections helpers
export function getBookingsCollection() {
  return getDB().collection('bookings');
}

export function getEnquiriesCollection() {
  return getDB().collection('enquiries');
}

export function getOrdersCollection() {
  return getDB().collection('orders');
}

export function getPackagesCollection() {
  return getDB().collection('packages');
}

// Database Initialization (Indexes & Initial Seeding)
async function initDatabase(database) {
  try {
    const bookingsCol = database.collection('bookings');
    const enquiriesCol = database.collection('enquiries');
    const ordersCol = database.collection('orders');

    // Create helpful indexes
    await bookingsCol.createIndex({ bookingRef: 1 }, { unique: true, sparse: true });
    await bookingsCol.createIndex({ email: 1 });
    await bookingsCol.createIndex({ createdAt: -1 });

    await enquiriesCol.createIndex({ createdAt: -1 });
    await ordersCol.createIndex({ orderId: 1 }, { unique: true, sparse: true });

    // Seed existing bookings from data/bookings.json if collection is empty
    const count = await bookingsCol.countDocuments();
    if (count === 0) {
      const bookingsJsonPath = path.join(rootDir, 'data', 'bookings.json');
      if (fs.existsSync(bookingsJsonPath)) {
        try {
          const raw = fs.readFileSync(bookingsJsonPath, 'utf8');
          const seedBookings = JSON.parse(raw);
          if (Array.isArray(seedBookings) && seedBookings.length > 0) {
            await bookingsCol.insertMany(seedBookings);
            console.log(`[MongoDB] Seeded ${seedBookings.length} initial bookings into collection 'bookings'`);
          }
        } catch (seedErr) {
          console.warn('[MongoDB] Notice: Could not seed bookings.json:', seedErr.message);
        }
      }
    }

    // Seed packages if collection is empty
    const packagesCol = database.collection('packages');
    const pkgCount = await packagesCol.countDocuments();
    if (pkgCount === 0) {
      const initialPackages = [
        {
          key: 'day-outing',
          title: '01 — DAY OUTING',
          displayTitle: 'Day Outing',
          price: 15000,
          unit: 'Day',
          capacity: 'Up to 15 Guests',
          maxGuests: 15,
          duration: 'Day Time',
          idealFor: 'Families • Friends • Reunions',
          active: true,
          updatedAt: new Date().toISOString()
        },
        {
          key: 'celebrations',
          title: '02 — BIRTHDAYS & CELEBRATIONS',
          displayTitle: 'Birthdays & Celebrations',
          price: 50000,
          unit: 'Event',
          capacity: 'Up to 100 Guests',
          maxGuests: 100,
          duration: 'Full Day',
          idealFor: 'Birthdays • Anniversaries • Private Gatherings',
          active: true,
          updatedAt: new Date().toISOString()
        },
        {
          key: 'overnight-stay',
          title: '03 — OVERNIGHT STAY',
          displayTitle: 'Overnight Stay',
          price: 22000,
          unit: '24 Hrs',
          capacity: 'Up to 25 Guests',
          maxGuests: 25,
          duration: '24 Hours',
          idealFor: 'Families • Friends • Reunions',
          active: true,
          updatedAt: new Date().toISOString()
        }
      ];
      await packagesCol.insertMany(initialPackages);
      console.log(`[MongoDB] Seeded ${initialPackages.length} packages into collection 'packages'`);
    }
  } catch (initErr) {
    console.warn('[MongoDB] Index/Seed notice:', initErr.message);
  }
}
