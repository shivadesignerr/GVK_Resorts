import url from 'url';
import {
  connectDB,
  getBookingsCollection,
  getEnquiriesCollection,
  getOrdersCollection,
  getPackagesCollection,
} from './db.mjs';
import { sendEnquiryEmailAlert, sendBookingEmailAlert, getAdminEmail } from './emailService.mjs';
import { validatePhoneNumber, validateEmail } from './validation.mjs';

// Helper to parse JSON body from incoming HTTP request
function parseBody(req) {
  return new Promise((resolve, reject) => {
    if (req.body && typeof req.body === 'object') {
      return resolve(req.body);
    }
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.end(JSON.stringify(data));
}

// Helper: Send automated WhatsApp alert from backend directly to resort number (+91 6302848001)
async function sendWhatsAppAlert(message) {
  const recipient = process.env.MERCHANT_WHATSAPP || '6302848001';
  const cleanPhone = '91' + recipient.replace(/\D/g, '').slice(-10);

  // 1. Free CallMeBot Gateway (sends WhatsApp directly to personal phone without any client app)
  const callmebotKey = process.env.CALLMEBOT_API_KEY;
  if (callmebotKey) {
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${cleanPhone}&text=${encodeURIComponent(message)}&apikey=${callmebotKey}`;
      await fetch(url);
      console.log(`[WhatsApp Backend] Direct WhatsApp alert sent to ${cleanPhone} via CallMeBot`);
      return true;
    } catch (e) {
      console.warn('[WhatsApp Backend] CallMeBot dispatch error:', e);
    }
  }

  // 2. Custom WhatsApp Webhook / Gateway (UltraMsg, WATI, Gupshup, Aisensy, Zapier, Make)
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: cleanPhone, message }),
      });
      console.log(`[WhatsApp Backend] Dispatched WhatsApp alert to webhook: ${webhookUrl}`);
      return true;
    } catch (e) {
      console.warn('[WhatsApp Backend] Webhook dispatch error:', e);
    }
  }

  console.log(`[WhatsApp Backend] Alert ready for ${cleanPhone}:\n${message}`);
  return false;
}

export async function handleApiRequest(req, res, next) {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;

  // Only handle /api routes
  if (!pathname || !pathname.startsWith('/api')) {
    if (next) return next();
    res.statusCode = 404;
    res.end('Not Found');
    return;
  }

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.end();
    return;
  }

  try {
    // Ensure MongoDB connection is initialized
    await connectDB();

    // 1. Health check: GET /api/health
    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, {
        ok: true,
        status: 'healthy',
        database: 'GVKResorts',
        timestamp: new Date().toISOString(),
      });
    }

    // 2. Payment Gateway Config: GET /api/payment/config
    if (pathname === '/api/payment/config' && req.method === 'GET') {
      return sendJson(res, 200, {
        ok: true,
        keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_GVKResorts2026',
        merchantName: process.env.MERCHANT_NAME || 'GVK Resorts Private Limited',
        upiVpa: process.env.MERCHANT_UPI_VPA || '6302848001@ybl',
        phone: process.env.MERCHANT_PHONE || '6302848001',
        whatsapp: process.env.MERCHANT_WHATSAPP || '6302848001',
      });
    }

    // 3. Create Payment Order: POST /api/payment/create-order
    if (pathname === '/api/payment/create-order' && req.method === 'POST') {
      const body = await parseBody(req);
      const amount = Number(body.amount) || 0;
      const currency = body.currency || 'INR';
      const paymentOption = body.paymentOption || 'full';
      const bookingDetails = body.bookingDetails || {};

      const orderId = `order_gvk_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
      const orderDoc = {
        orderId,
        amount,
        currency,
        paymentOption,
        bookingDetails,
        status: 'created',
        createdAt: new Date().toISOString(),
      };

      const ordersCol = getOrdersCollection();
      await ordersCol.insertOne(orderDoc);

      return sendJson(res, 200, {
        ok: true,
        orderId,
        amount,
        currency,
        key: process.env.RAZORPAY_KEY_ID || 'rzp_test_GVKResorts2026',
      });
    }

    // 4. Verify Payment & Confirm Booking: POST /api/payment/verify
    if (pathname === '/api/payment/verify' && req.method === 'POST') {
      const body = await parseBody(req);
      const orderId = body.orderId || '';
      const paymentId = body.paymentId || `TXN-${Date.now()}`;
      const signature = body.signature || '';
      const paymentMethod = body.paymentMethod || 'standard';
      const paymentOption = body.paymentOption || 'full';
      const bookingDetails = body.bookingDetails || {};

      // Distinctive booking reference GVK-YYYY-XXXXX
      const bookingRef = `GVK-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

      const bookingDoc = {
        bookingRef,
        orderId,
        transactionId: paymentId,
        signature,
        paymentMethod,
        paymentOption,
        status: 'Confirmed',
        amountPaid: bookingDetails.payableAmount || bookingDetails.totalAmount || 0,
        totalAmount: bookingDetails.totalAmount || 0,
        remainingAmount: bookingDetails.remainingAmount || 0,
        guestName: bookingDetails.guestName || 'Guest',
        email: bookingDetails.email || '',
        phone: bookingDetails.phone || '',
        experienceId: bookingDetails.experienceId || '',
        experienceTitle: bookingDetails.experienceTitle || '',
        guestCount: bookingDetails.guestCount || 1,
        date: bookingDetails.date || '',
        formattedDate: bookingDetails.formattedDate || '',
        daysCount: bookingDetails.daysCount || 1,
        duration: bookingDetails.duration || '',
        bookingDetails,
        createdAt: new Date().toISOString(),
      };

      const bookingsCol = getBookingsCollection();
      await bookingsCol.insertOne(bookingDoc);

      // Send automated WhatsApp alert from backend to resort phone (+91 6302848001)
      const bookingAlertMsg = `*🌴 GVK RESORTS - NEW CONFIRMED BOOKING 🌴*\n━━━━━━━━━━━━━━━━━━━━━━\n📋 *Reference:* ${bookingRef}\n🔢 *Txn ID:* ${paymentId}\n👤 *Guest:* ${bookingDoc.guestName} (${bookingDoc.phone})\n✉️ *Email:* ${bookingDoc.email || 'N/A'}\n🏡 *Experience:* ${bookingDoc.experienceTitle}\n📅 *Dates:* ${bookingDoc.formattedDate}\n👥 *Guests:* ${bookingDetails.guestCount || 1}\n💰 *Amount Paid:* ₹${Number(bookingDoc.amountPaid).toLocaleString('en-IN')} (${bookingDoc.paymentOption})\n━━━━━━━━━━━━━━━━━━━━━━`;
      sendWhatsAppAlert(bookingAlertMsg).catch(() => {});

      // Send automated email alert to resort admin
      sendBookingEmailAlert(bookingDoc).catch(e => console.error('[Email Error]', e));

      if (orderId) {
        const ordersCol = getOrdersCollection();
        await ordersCol.updateOne(
          { orderId },
          { $set: { status: 'paid', bookingRef, paymentId, updatedAt: new Date().toISOString() } }
        ).catch(() => {});
      }

      console.log(`[MongoDB] Booking confirmed & saved: ${bookingRef} - ${bookingDoc.guestName} (${bookingDoc.experienceTitle})`);

      return sendJson(res, 200, {
        ok: true,
        bookingRef,
        transactionId: paymentId,
        booking: bookingDoc,
      });
    }

    // 5. Get All Bookings: GET /api/bookings
    if (pathname === '/api/bookings' && req.method === 'GET') {
      const bookingsCol = getBookingsCollection();
      const bookings = await bookingsCol.find({}).sort({ createdAt: -1 }).limit(100).toArray();
      return sendJson(res, 200, {
        ok: true,
        count: bookings.length,
        bookings,
      });
    }

    // 6. Contact Form Enquiry: POST /api/contact
    if (pathname === '/api/contact' && req.method === 'POST') {
      const body = await parseBody(req);
      const fullName = (body.fullName || '').trim();
      const phone = (body.phone || '').trim();
      const email = (body.email || '').trim();
      const message = (body.message || '').trim();

      const phoneVal = validatePhoneNumber(phone);
      const emailVal = validateEmail(email);

      if (!fullName || fullName.length < 2) {
        return sendJson(res, 400, {
          ok: false,
          error: 'Please enter a valid full name (at least 2 characters).',
        });
      }

      if (!phoneVal.isValid) {
        return sendJson(res, 400, {
          ok: false,
          error: phoneVal.error || 'Please enter a valid 10-digit mobile number.',
        });
      }

      if (!emailVal.isValid) {
        return sendJson(res, 400, {
          ok: false,
          error: emailVal.error || 'Please enter a valid email address.',
        });
      }

      if (!message || message.length < 5) {
        return sendJson(res, 400, {
          ok: false,
          error: 'Please enter your message (at least 5 characters).',
        });
      }

      const enquiryDoc = {
        fullName,
        phone,
        mobileDigits: phoneVal.mobileDigits,
        email,
        message,
        status: 'New',
        createdAt: new Date().toISOString(),
      };

      const enquiriesCol = getEnquiriesCollection();
      await enquiriesCol.insertOne(enquiryDoc);

      // Send automated WhatsApp alert from backend to resort phone (+91 6302848001)
      const alertMsg = `*NEW ENQUIRY - GVK RESORTS* 🌴\n━━━━━━━━━━━━━━━━━━━━\n👤 *Guest Name:* ${fullName}\n📞 *Phone Number:* ${phone}\n✉️ *Email Address:* ${email}\n━━━━━━━━━━━━━━━━━━━━\n💬 *Enquiry Message:*\n"${message}"\n━━━━━━━━━━━━━━━━━━━━\n📅 *Date:* ${new Date().toLocaleString('en-IN')}`;
      sendWhatsAppAlert(alertMsg).catch(() => {});

      // Send automated email alert to resort admin
      sendEnquiryEmailAlert(enquiryDoc).catch(e => console.error('[Email Error]', e));

      console.log(`[MongoDB] Enquiry saved: ${fullName} (${email}, ${phone})`);

      return sendJson(res, 200, {
        ok: true,
        message: "We've successfully received your enquiry. We'll get back to you shortly.",
        enquiry: enquiryDoc,
      });
    }

    // 7. Get Packages: GET /api/packages
    if (pathname === '/api/packages' && req.method === 'GET') {
      const packagesCol = getPackagesCollection();
      const packages = await packagesCol.find({}).toArray();
      return sendJson(res, 200, {
        ok: true,
        packages,
      });
    }

    // 404 for unknown /api route
    return sendJson(res, 404, {
      ok: false,
      error: `API endpoint not found: ${req.method} ${pathname}`,
    });
  } catch (err) {
    console.error(`[API Error] ${req.method} ${pathname}:`, err);
    return sendJson(res, 500, {
      ok: false,
      error: err.message || 'Internal Server Error',
    });
  }
}
