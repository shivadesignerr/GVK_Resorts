import nodemailer from 'nodemailer';
import { getSettingsCollection } from './db.mjs';

export const DEFAULT_ALERT_EMAIL = 'myworkspacegvkdigital@gmail.com';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getAdminEmail() {
  const fromEnv = (process.env.RESORT_ADMIN_EMAIL || '').trim();
  const fromUser = (process.env.EMAIL_USER || '').trim();
  return fromEnv || fromUser || DEFAULT_ALERT_EMAIL;
}

export function getEmailTransportInfo() {
  const user = (process.env.EMAIL_USER || '').trim();
  const pass = (process.env.EMAIL_PASS || '').trim();
  const resendKey = (process.env.RESEND_API_KEY || '').trim();

  if (user && pass) {
    return {
      mode: process.env.SMTP_HOST ? 'smtp' : 'gmail',
      label: process.env.SMTP_HOST
        ? `Custom SMTP (${process.env.SMTP_HOST})`
        : `Gmail SMTP (${user})`,
      configured: true,
    };
  }

  if (resendKey) {
    return {
      mode: 'resend',
      label: 'Resend HTTPS API',
      configured: true,
    };
  }

  return {
    mode: 'formsubmit',
    label: 'Unconfigured (FormSubmit fallback only — configure EMAIL_PASS or RESEND_API_KEY)',
    configured: false,
  };
}

const EMAIL_CFG_TTL_MS = 15000;
let cachedEmailCfg = null;
let cachedEmailCfgAt = 0;

export function invalidateEmailConfigCache() {
  cachedEmailCfg = null;
  cachedEmailCfgAt = 0;
}

export async function resolveEmailConfig() {
  if (cachedEmailCfg && Date.now() - cachedEmailCfgAt < EMAIL_CFG_TTL_MS) {
    return cachedEmailCfg;
  }

  let settings = null;
  try {
    const col = getSettingsCollection();
    settings = await col.findOne({ key: 'default' });
  } catch {
    settings = null;
  }

  const alertEmail =
    (settings?.alertEmail || '').trim() ||
    (process.env.RESORT_ADMIN_EMAIL || '').trim() ||
    DEFAULT_ALERT_EMAIL;

  cachedEmailCfg = {
    alertEmail,
    enabled: settings?.emailAlertsEnabled !== false,
    transport: getEmailTransportInfo(),
  };
  cachedEmailCfgAt = Date.now();

  return cachedEmailCfg;
}

let cachedTransporter = null;
let cachedTransporterKey = '';

function getTransporter() {
  const user = (process.env.EMAIL_USER || '').trim();
  const rawPass = (process.env.EMAIL_PASS || '').trim();
  const host = (process.env.SMTP_HOST || '').trim();
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE === 'false' ? false : true;
  const pass = !host ? rawPass.replace(/\s+/g, '') : rawPass;

  if (!user || !pass) {
    return null;
  }

  const key = `${host}|${port}|${secure}|${user}|${pass}`;
  if (cachedTransporter && cachedTransporterKey === key) {
    return cachedTransporter;
  }

  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  const baseTransportConfig = host
    ? {
        host,
        port,
        secure,
        connectionTimeout: 8000,
        greetingTimeout: 6000,
        socketTimeout: 10000,
        auth: { user, pass },
      }
    : {
        service: 'gmail',
        connectionTimeout: 8000,
        greetingTimeout: 6000,
        socketTimeout: 10000,
        auth: { user, pass },
      };

  cachedTransporter = nodemailer.createTransport(
    isServerless
      ? baseTransportConfig
      : {
          pool: true,
          maxConnections: 3,
          maxMessages: 50,
          ...baseTransportConfig,
        }
  );
  cachedTransporterKey = key;

  return cachedTransporter;
}

async function sendViaResend({ to, subject, text, html, replyTo }) {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey) return { ok: false, error: 'RESEND_API_KEY missing' };

  const from = (process.env.RESEND_FROM || '').trim() || 'GVK Resorts <onboarding@resend.dev>';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6500);

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject,
        text,
        html,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data?.id) {
      console.log(`[Email Service (Resend)] Delivered to ${to} (ID: ${data.id})`);
      return { ok: true, channel: 'resend', messageId: data.id };
    }
    const errMsg = data?.message || data?.error || `HTTP ${res.status}`;
    console.warn(`[Email Service (Resend)] Failed for ${to}: ${errMsg}`);
    return { ok: false, channel: 'resend', error: errMsg };
  } catch (err) {
    console.error('[Email Service (Resend)] Error:', err?.message || err);
    return { ok: false, channel: 'resend', error: err?.message || 'Resend request failed' };
  } finally {
    clearTimeout(timer);
  }
}

async function sendViaFormSubmit(toEmail, subject, data, replyTo = '') {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6500);

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(toEmail)}`, {
      method: 'POST',
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Referer: 'https://gvkresorts.com/',
        Origin: 'https://gvkresorts.com',
      },
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        ...(replyTo && replyTo !== 'N/A' ? { _replyto: replyTo } : {}),
        ...data,
      }),
    });
    const result = await res.json().catch(() => ({}));
    const msg = String(result?.message || result?.detail || '');
    const needsActivation = /activat/i.test(msg);
    const ok = res.ok && (result?.success === 'true' || result?.success === true);

    console.log(`[Email Service (FormSubmit)] Delivery status for ${toEmail} (HTTP ${res.status}):`, result);
    const friendlyError = ok
      ? undefined
      : res.status >= 500
      ? `FormSubmit external relay is down (HTTP ${res.status}). Configure Gmail App Password (EMAIL_PASS) or RESEND_API_KEY in config.env / .env for direct reliable delivery.`
      : msg || `HTTP ${res.status}`;

    return {
      ok,
      channel: 'formsubmit',
      needsActivation,
      message: msg,
      error: friendlyError,
    };
  } catch (err) {
    console.error(`[Email Service (FormSubmit)] Error:`, err?.message || err);
    return {
      ok: false,
      channel: 'formsubmit',
      error: err?.message || 'FormSubmit request failed',
    };
  } finally {
    clearTimeout(timer);
  }
}

function isFreeWebmailAddress(email) {
  return /@(gmail\.com|googlemail\.com|yahoo\.com|outlook\.com|hotmail\.com|live\.com)$/i.test(
    String(email || '').trim()
  );
}

async function dispatchEmail({
  to,
  subject,
  text,
  html,
  replyTo,
  formData,
  force = false,
  customerFacing = false,
}) {
  const cfg = await resolveEmailConfig();
  const recipient = (to || cfg.alertEmail || DEFAULT_ALERT_EMAIL).trim();

  if (!force && !cfg.enabled) {
    console.log(`[Email Service] Skipped "${subject}" — emailAlertsEnabled is false.`);
    return { ok: true, skipped: true, recipient };
  }

  const validReplyTo =
    replyTo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(replyTo).trim())
      ? String(replyTo).trim()
      : undefined;

  // 1. Try Nodemailer (Gmail / Custom SMTP) if configured (with 1 fresh-socket retry on transient failure)
  let smtpError = '';
  for (let attempt = 0; attempt < 2; attempt++) {
    const transporter = getTransporter();
    if (!transporter) break;
    try {
      const fromAddr = (process.env.EMAIL_USER || recipient).trim();
      // Keep From and Reply-To aligned for customer-facing webmail sends to avoid spam heuristics
      const effectiveReplyTo =
        validReplyTo &&
        validReplyTo.toLowerCase() !== fromAddr.toLowerCase() &&
        !(customerFacing && isFreeWebmailAddress(fromAddr))
          ? validReplyTo
          : undefined;

      const info = await transporter.sendMail({
        from: { name: 'GVK Resorts', address: fromAddr },
        to: recipient,
        ...(effectiveReplyTo ? { replyTo: effectiveReplyTo } : {}),
        subject,
        text,
        html,
      });
      console.log(`[Email Service (SMTP)] Sent "${subject}" to ${recipient} (MsgID: ${info.messageId})`);
      return { ok: true, channel: 'smtp', recipient, messageId: info.messageId };
    } catch (err) {
      smtpError = err?.message || 'SMTP delivery failed';
      cachedTransporter = null;
      cachedTransporterKey = '';
      if (attempt === 0) {
        console.warn(`[Email Service (SMTP)] Attempt 1 failed, retrying with fresh connection:`, smtpError);
      } else {
        console.error(`[Email Service (SMTP)] Failed, checking fallback transports:`, smtpError);
      }
    }
  }

  // 2. Try Resend HTTPS API if configured
  if ((process.env.RESEND_API_KEY || '').trim()) {
    const resendRes = await sendViaResend({ to: recipient, subject, text, html, replyTo: validReplyTo });
    if (resendRes.ok) {
      return { ...resendRes, recipient };
    }
  }

  // 3. Do not send customer-facing emails through unaligned FormSubmit relay (lands in spam/needs activation)
  if (customerFacing) {
    return {
      ok: false,
      channel: 'smtp',
      recipient,
      error: smtpError || 'Customer email requires configured Gmail SMTP (EMAIL_USER / EMAIL_PASS) or verified Resend domain.',
    };
  }

  // 4. Fallback for admin-bound notifications: FormSubmit direct relay
  const fsRes = await sendViaFormSubmit(recipient, subject, formData, validReplyTo || '');
  return { ...fsRes, recipient };
}

/**
 * Send automated email alert when a guest submits a Contact Enquiry
 */
export async function sendEnquiryEmailAlert(enquiry) {
  const guestName = enquiry.fullName || 'Guest';
  const phone = enquiry.phone || 'N/A';
  const cleanPhone = phone.replace(/\D/g, '').slice(-10);
  const email = enquiry.email || 'N/A';
  const enquiryType = enquiry.enquiryType || 'General Enquiry';
  const enquiryRef = enquiry.enquiryRef || 'ENQUIRY';
  const status = enquiry.status || 'New';
  const customerId = enquiry.customerId || 'N/A';
  const message = enquiry.message || '';
  const dateStr = enquiry.createdAt
    ? new Date(enquiry.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    : new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const plainText = `🌴 NEW RESORT ENQUIRY - GVK RESORTS 🌴
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Enquiry ID:    ${enquiryRef}
Status:        ${status}
Enquiry Type:  ${enquiryType}
Customer ID:   ${customerId}
Guest Name:    ${guestName}
Phone Number:  ${phone}
Email Address: ${email}
Received At:   ${dateStr} (IST)

Enquiry Message:
"${message}"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Click to Call: tel:+91${cleanPhone}
Click to WhatsApp: https://wa.me/91${cleanPhone}
Reply Email: ${email}
`;

  const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5; margin: 0; padding: 24px 12px; color: #20242b; }
    .container { max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e5e5; border-radius: 10px; overflow: hidden; }
    .header { background: #253775; color: #ffffff; padding: 24px; text-align: center; }
    .header h1 { margin: 0 0 4px 0; font-size: 20px; font-weight: 600; color: #ffffff; }
    .header p { margin: 0; font-size: 12px; color: #dbeafe; text-transform: uppercase; letter-spacing: 0.08em; }
    .content { padding: 24px; }
    .badge { display: inline-block; background: #fffbeb; color: #d97706; border: 1px solid #fde68a; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; margin-bottom: 16px; }
    .info-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    .info-table td { padding: 9px 0; border-bottom: 1px solid #e5e5e5; font-size: 14px; }
    .info-table .label { font-weight: 600; color: #737373; width: 155px; }
    .info-table .value { color: #20242b; }
    .message-box { background: #f5f5f5; border-left: 4px solid #253775; padding: 14px 16px; border-radius: 6px; margin-bottom: 22px; color: #20242b; font-size: 14px; line-height: 1.6; }
    .btn { display: inline-block; padding: 10px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none; margin-right: 8px; margin-bottom: 8px; }
    .btn-call { background: #253775; color: #ffffff !important; }
    .btn-wa { background: #16a34a; color: #ffffff !important; }
    .btn-reply { background: #ffffff; color: #253775 !important; border: 1px solid #253775; }
    .footer { background: #f5f5f5; border-top: 1px solid #e5e5e5; padding: 14px 24px; text-align: center; font-size: 12px; color: #737373; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>GVK RESORTS</h1>
      <p>New Guest Enquiry Received</p>
    </div>
    <div class="content">
      <div class="badge">${escapeHtml(enquiryType)} • ${escapeHtml(status)} • ${escapeHtml(enquiryRef)}</div>
      <table class="info-table">
        <tr><td class="label">Enquiry ID</td><td class="value"><strong style="font-family:monospace;color:#253775;">${escapeHtml(enquiryRef)}</strong></td></tr>
        <tr><td class="label">Customer ID</td><td class="value"><code style="font-family:monospace;">${escapeHtml(customerId)}</code></td></tr>
        <tr><td class="label">Enquiry Type</td><td class="value">${escapeHtml(enquiryType)}</td></tr>
        <tr><td class="label">Status</td><td class="value">${escapeHtml(status)}</td></tr>
        <tr><td class="label">Guest Name</td><td class="value"><strong>${escapeHtml(guestName)}</strong></td></tr>
        <tr><td class="label">Phone Number</td><td class="value"><a href="tel:+91${escapeHtml(cleanPhone)}" style="color:#253775;font-weight:600;text-decoration:none;">${escapeHtml(phone)}</a></td></tr>
        <tr><td class="label">Email Address</td><td class="value"><a href="mailto:${escapeHtml(email)}" style="color:#20242b;text-decoration:none;">${escapeHtml(email)}</a></td></tr>
        <tr><td class="label">Submitted At (IST)</td><td class="value">${escapeHtml(dateStr)}</td></tr>
      </table>
      <div style="font-weight: 600; font-size: 13px; color: #737373; margin-bottom: 6px;">Full Enquiry Message</div>
      <div class="message-box">${escapeHtml(message).replace(/\n/g, '<br>')}</div>
      <div>
        <a href="tel:+91${escapeHtml(cleanPhone)}" class="btn btn-call">Call Guest</a>
        <a href="https://wa.me/91${escapeHtml(cleanPhone)}?text=Hello%20${encodeURIComponent(guestName)}%2C%20thank%20you%20for%20contacting%20GVK%20Resorts." class="btn btn-wa">WhatsApp</a>
        <a href="mailto:${escapeHtml(email)}?subject=Re%3A%20Enquiry%20at%20GVK%20Resorts" class="btn btn-reply">Reply Email</a>
      </div>
    </div>
    <div class="footer">GVK Resorts Automated Notification • Helpline: +91 6302848001</div>
  </div>
</body>
</html>`;

  return await dispatchEmail({
    subject: `🌴 New Resort Enquiry (${enquiryRef}): ${guestName} (${phone})`,
    text: plainText,
    html: htmlContent,
    replyTo: email,
    formData: {
      Type: `Website Enquiry (${enquiryType})`,
      Enquiry_ID: enquiryRef,
      Status: status,
      Customer_ID: customerId,
      Guest_Name: guestName,
      Phone_Number: phone,
      Click_To_Call: `tel:+91${cleanPhone}`,
      WhatsApp_Link: `https://wa.me/91${cleanPhone}`,
      Guest_Email: email,
      Enquiry_Message: message,
      Received_At_IST: dateStr,
      Resort: 'GVK Resorts (Warangal)',
    },
  });
}

/**
 * Send automated email alert when a booking is created / confirmed
 */
export async function sendBookingEmailAlert(booking) {
  const guestName = booking.guestName || 'Guest';
  const phone = booking.phone || 'N/A';
  const cleanPhone = phone.replace(/\D/g, '').slice(-10);
  const email = booking.email || 'N/A';
  const customerId = booking.customerId || 'N/A';
  const bookingRef = booking.bookingRef || 'GVK-RESERVATION';
  const orderId = booking.orderId || 'N/A';
  const txnId = booking.transactionId || 'N/A';
  const experienceTitle = booking.experienceTitle || 'Resort Stay';
  const experienceId = booking.experienceId || 'N/A';
  const checkInDate = booking.date || 'N/A';
  const checkOutDate = booking.endDate || booking.date || 'N/A';
  const formattedDate = booking.formattedDate || checkInDate || 'Scheduled Date';
  const daysCount = Number(booking.daysCount || 1);
  const duration = booking.duration || 'Day Visit';
  const guestCount = booking.guestCount || 1;
  const totalAmount = Number(booking.totalAmount || 0).toLocaleString('en-IN');
  const amountPaid = Number(booking.amountPaid || 0).toLocaleString('en-IN');
  const remainingAmount = Number(booking.remainingAmount || 0).toLocaleString('en-IN');
  const paymentStatus = booking.paymentStatus || 'Confirmed';
  const paymentOption =
    booking.paymentOption === 'advance'
      ? 'Advance Payment'
      : booking.paymentOption === 'unpaid'
      ? 'Pay at Resort'
      : 'Full Payment';
  const paymentMethod = (booking.paymentMethod || 'standard').toUpperCase();
  const bookingStatus = booking.bookingStatus || 'Confirmed';
  const sourceLabel =
    booking.source === 'manual'
      ? `Admin Manual Booking${booking.createdBy ? ` (by ${booking.createdBy})` : ''}`
      : 'Website Online Booking';
  const staffNote = booking.staffNote || booking.note || '';
  const dateStr = booking.createdAt
    ? new Date(booking.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    : new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  const plainText = `🎉 NEW RESORT BOOKING (${bookingStatus.toUpperCase()}) - GVK RESORTS 🎉
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Booking Reference: ${bookingRef}
Source:            ${sourceLabel}
Booking Status:    ${bookingStatus}
Payment Status:    ${paymentStatus}
Order ID:          ${orderId}
Transaction ID:    ${txnId}

RESERVATION DETAILS:
Experience:        ${experienceTitle} (${experienceId})
Stay Period:       ${formattedDate}
Check-in Date:     ${checkInDate}
Check-out Date:    ${checkOutDate} (${daysCount} ${daysCount === 1 ? 'Day' : 'Days'} · ${duration})
Guest Count:       ${guestCount} Guests

PAYMENT SUMMARY:
Total Amount:      ₹${totalAmount}
Amount Paid:       ₹${amountPaid} (${paymentOption})
Remaining Balance: ₹${remainingAmount}
Payment Method:    ${paymentMethod}

GUEST & CUSTOMER DETAILS:
Customer ID:       ${customerId}
Guest Name:        ${guestName}
Phone Number:      ${phone}
Email Address:     ${email}
Booked At (IST):   ${dateStr}
${staffNote ? `Staff Note:        ${staffNote}\n` : ''}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Click to Call: tel:+91${cleanPhone}
Click to WhatsApp: https://wa.me/91${cleanPhone}
Reply Email: ${email}
`;

  const htmlContent = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f5f5f5; margin: 0; padding: 24px 12px; color: #20242b; }
    .container { max-width: 620px; margin: 0 auto; background: #ffffff; border: 1px solid #e5e5e5; border-radius: 10px; overflow: hidden; }
    .header { background: #253775; color: #ffffff; padding: 24px; text-align: center; }
    .header h1 { margin: 0 0 4px 0; font-size: 20px; font-weight: 600; color: #ffffff; }
    .header p { margin: 0; font-size: 12px; color: #dbeafe; text-transform: uppercase; letter-spacing: 0.08em; }
    .content { padding: 24px; }
    .badge { display: inline-block; background: #f0fdf4; color: #16a34a; border: 1px solid #bbf7d0; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; margin-bottom: 16px; }
    .info-table { width: 100%; border-collapse: collapse; margin-bottom: 18px; }
    .info-table td { padding: 8px 0; border-bottom: 1px solid #e5e5e5; font-size: 14px; }
    .info-table .label { font-weight: 600; color: #737373; width: 165px; }
    .info-table .value { color: #20242b; }
    .price-box { background: #f5f5f5; border: 1px solid #e5e5e5; padding: 14px 16px; border-radius: 8px; margin: 16px 0; }
    .btn { display: inline-block; padding: 10px 16px; border-radius: 8px; font-size: 13px; font-weight: 600; text-decoration: none; margin-right: 8px; margin-bottom: 8px; }
    .btn-call { background: #253775; color: #ffffff !important; }
    .btn-wa { background: #16a34a; color: #ffffff !important; }
    .btn-reply { background: #ffffff; color: #253775 !important; border: 1px solid #253775; }
    .footer { background: #f5f5f5; border-top: 1px solid #e5e5e5; padding: 14px 24px; text-align: center; font-size: 12px; color: #737373; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>GVK RESORTS</h1>
      <p>Complete Full-Resort Reservation Details</p>
    </div>
    <div class="content">
      <div class="badge">${escapeHtml(bookingStatus)} • ${escapeHtml(paymentStatus)} • ${escapeHtml(sourceLabel)}</div>
      <table class="info-table">
        <tr><td class="label">Booking Reference</td><td class="value"><strong style="color:#253775;font-family:monospace;">${escapeHtml(bookingRef)}</strong></td></tr>
        <tr><td class="label">Booking Source</td><td class="value">${escapeHtml(sourceLabel)}</td></tr>
        <tr><td class="label">Booking Status</td><td class="value"><strong>${escapeHtml(bookingStatus)}</strong></td></tr>
        <tr><td class="label">Payment Status</td><td class="value"><strong>${escapeHtml(paymentStatus)}</strong></td></tr>
        <tr><td class="label">Order ID</td><td class="value"><code>${escapeHtml(orderId)}</code></td></tr>
        <tr><td class="label">Transaction ID</td><td class="value"><code>${escapeHtml(txnId)}</code></td></tr>
        <tr><td class="label">Experience</td><td class="value"><strong>${escapeHtml(experienceTitle)}</strong></td></tr>
        <tr><td class="label">Stay Dates</td><td class="value"><strong>${escapeHtml(formattedDate)}</strong> (${escapeHtml(duration)})</td></tr>
        <tr><td class="label">Check-in / Check-out</td><td class="value">${escapeHtml(checkInDate)} → ${escapeHtml(checkOutDate)} (${escapeHtml(daysCount)} ${daysCount === 1 ? 'Day' : 'Days'})</td></tr>
        <tr><td class="label">Total Guests</td><td class="value">${escapeHtml(guestCount)} Guests</td></tr>
      </table>

      <div class="price-box">
        <div style="font-weight:600;font-size:12px;color:#737373;text-transform:uppercase;margin-bottom:8px;">Complete Payment Breakdown</div>
        <div style="font-size:14px;margin-bottom:4px;">Total Package Amount: <strong>₹${escapeHtml(totalAmount)}</strong></div>
        <div style="font-size:15px;color:#16a34a;margin-bottom:4px;">Amount Paid (${escapeHtml(paymentOption)}): <strong>₹${escapeHtml(amountPaid)}</strong></div>
        <div style="font-size:14px;color:${Number(booking.remainingAmount || 0) > 0 ? '#d97706' : '#737373'};margin-bottom:4px;">Remaining Balance: <strong>₹${escapeHtml(remainingAmount)}</strong></div>
        <div style="font-size:13px;color:#737373;margin-top:6px;">Payment Method: ${escapeHtml(paymentMethod)}</div>
      </div>

      <table class="info-table">
        <tr><td class="label">Customer ID</td><td class="value"><code style="font-family:monospace;">${escapeHtml(customerId)}</code></td></tr>
        <tr><td class="label">Guest Name</td><td class="value"><strong>${escapeHtml(guestName)}</strong></td></tr>
        <tr><td class="label">Phone Number</td><td class="value"><a href="tel:+91${escapeHtml(cleanPhone)}" style="color:#253775;font-weight:600;text-decoration:none;">${escapeHtml(phone)}</a></td></tr>
        <tr><td class="label">Email Address</td><td class="value"><a href="mailto:${escapeHtml(email)}" style="color:#20242b;text-decoration:none;">${escapeHtml(email)}</a></td></tr>
        <tr><td class="label">Booked At (IST)</td><td class="value">${escapeHtml(dateStr)}</td></tr>
        ${staffNote ? `<tr><td class="label">Staff Note</td><td class="value">${escapeHtml(staffNote)}</td></tr>` : ''}
      </table>

      <div>
        <a href="tel:+91${escapeHtml(cleanPhone)}" class="btn btn-call">Call Guest</a>
        <a href="https://wa.me/91${escapeHtml(cleanPhone)}?text=Hello%20${encodeURIComponent(guestName)}%2C%20thank%20you%20for%20booking%20at%20GVK%20Resorts.%20Your%20Booking%20Reference%20is%20${encodeURIComponent(bookingRef)}." class="btn btn-wa">WhatsApp Guest</a>
        <a href="mailto:${escapeHtml(email)}?subject=Your%20GVK%20Resorts%20Booking%20(${encodeURIComponent(bookingRef)})" class="btn btn-reply">Email Guest</a>
      </div>
    </div>
    <div class="footer">GVK Resorts Automated Notification • Helpline: +91 6302848001</div>
  </div>
</body>
</html>`;

  return await dispatchEmail({
    subject: `🎉 New Booking (${bookingRef}): ${guestName} — ${experienceTitle} (₹${amountPaid})`,
    text: plainText,
    html: htmlContent,
    replyTo: email,
    formData: {
      Type: `${sourceLabel} (${bookingStatus})`,
      Booking_Reference: bookingRef,
      Booking_Status: bookingStatus,
      Payment_Status: paymentStatus,
      Order_ID: orderId,
      Transaction_ID: txnId,
      Customer_ID: customerId,
      Experience_Package: `${experienceTitle} (${experienceId})`,
      Stay_Period: formattedDate,
      Check_In_Date: checkInDate,
      Check_Out_Date: checkOutDate,
      Days_And_Duration: `${daysCount} Day(s) • ${duration}`,
      Guest_Count: `${guestCount} Guests`,
      Total_Amount: `₹${totalAmount}`,
      Amount_Paid: `₹${amountPaid} (${paymentOption})`,
      Remaining_Balance: `₹${remainingAmount}`,
      Payment_Method: paymentMethod,
      Guest_Name: guestName,
      Phone_Number: phone,
      Click_To_Call: `tel:+91${cleanPhone}`,
      WhatsApp_Link: `https://wa.me/91${cleanPhone}`,
      Guest_Email: email,
      ...(staffNote ? { Staff_Note: staffNote } : {}),
      Booking_Time_IST: dateStr,
      Resort: 'GVK Resorts (Warangal)',
    },
  });
}

function isLocalOriginOrHost(value) {
  return /^(https?:\/\/)?(localhost|127\.0\.0\.1|0\.0\.0\.0)(:\d+)?(\/|$)/i.test(
    String(value || '').trim()
  );
}

export function resolvePublicBookingUrl(req) {
  const envBase = (process.env.PUBLIC_SITE_URL || process.env.SITE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  if (envBase) return `${envBase}/booking`;

  const origin = String(req?.headers?.origin || '')
    .trim()
    .replace(/\/+$/, '');
  if (/^https?:\/\/[^/]+$/i.test(origin) && !isLocalOriginOrHost(origin)) {
    return `${origin}/booking`;
  }

  const host = String(req?.headers?.['x-forwarded-host'] || req?.headers?.host || '').trim();
  if (host && !isLocalOriginOrHost(host)) {
    const protoHeader = String(req?.headers?.['x-forwarded-proto'] || '')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const proto = protoHeader === 'http' || protoHeader === 'https' ? protoHeader : 'https';
    return `${proto}://${host}/booking`;
  }

  const vercelProd = String(process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '')
    .trim()
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '');
  if (vercelProd && !isLocalOriginOrHost(vercelProd)) {
    return `https://${vercelProd}/booking`;
  }

  return 'https://gvkresorts.com/booking';
}

export async function sendCustomerBookingCancellationEmail(
  booking,
  { reason = '', cancelledBy = 'GVK Resorts Team', bookingUrl = '' } = {}
) {
  const customerEmail = String(booking.email || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
    return { ok: false, skipped: true, recipient: customerEmail, error: 'No valid customer email address on booking.' };
  }

  const cfg = await resolveEmailConfig();
  const smtpUser = (process.env.EMAIL_USER || '').trim();
  const resortReplyEmail = (smtpUser || cfg.alertEmail || DEFAULT_ALERT_EMAIL).trim();
  const guestName = booking.guestName || 'Guest';
  const bookingRef = booking.bookingRef || 'GVK-BOOKING';
  const experienceTitle = booking.experienceTitle || booking.experienceId || 'Resort Stay';
  const formattedDate = booking.formattedDate || booking.date || 'N/A';
  const duration = booking.duration || 'Full Day';
  const guestCount = Number(booking.guestCount) || 1;
  const amountPaidNum = Number(booking.amountPaid) || 0;
  const amountPaidFormatted = amountPaidNum.toLocaleString('en-IN');
  const cancelReason = String(reason || booking.cancellationReason || 'Operational / Schedule Change').trim();
  const cancelledAtStr = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const rawTargetUrl = String(bookingUrl || resolvePublicBookingUrl()).trim();
  const targetBookingUrl = isLocalOriginOrHost(rawTargetUrl)
    ? resolvePublicBookingUrl()
    : rawTargetUrl;

  const refundIntroText =
    amountPaidNum > 0
      ? `Option 2 - Bank Account Details for Refund (Rs. ${amountPaidFormatted}):
If you prefer a refund instead of rescheduling, please reply directly to this email or contact us on +91 63028 48001 (Phone / WhatsApp) with your bank account details:
- Account Holder Name
- Bank Name & Branch
- Account Number
- IFSC Code
- UPI ID (Optional)`
      : `Option 2 - Bank Account Details for Refund:
If you made any advance payment for this booking and prefer a refund, please reply directly to this email or contact us on +91 63028 48001 (Phone / WhatsApp) with your bank account details (Account Holder Name, Bank Name & Branch, Account Number, IFSC Code).`;

  const plainText = `Dear ${guestName},

We regret to inform you that your reservation (${bookingRef}) at GVK Resorts has been cancelled due to the following reason:

Reason: ${cancelReason}

Option 1 - Choose Another Date & Book the Resort:
If you would like to reschedule your visit, you can check available dates and book online here:
Book Now: ${targetBookingUrl}

${refundIntroText}

Reservation Summary:
- Booking Reference: ${bookingRef}
- Experience: ${experienceTitle}
- Stay Dates: ${formattedDate} (${duration})
- Guests: ${guestCount}
- Amount Paid: Rs. ${amountPaidFormatted}
- Status: Cancelled
- Updated On: ${cancelledAtStr} (IST)

Warm regards,
${cancelledBy}
GVK Resorts
Phone / WhatsApp: +91 63028 48001
Email: ${resortReplyEmail}`;

  const refundDescHtml =
    amountPaidNum > 0
      ? `If you would prefer a refund of <strong>₹${escapeHtml(amountPaidFormatted)}</strong>, please reply directly to this email (or reach us on WhatsApp / phone at <strong>+91 63028 48001</strong>) with your bank account details:`
      : `If you paid any booking advance and prefer a refund, please reply directly to this email (or reach us on WhatsApp / phone at <strong>+91 63028 48001</strong>) with your bank account details:`;

  const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>GVK Resorts Reservation Update</title>
</head>
<body style="margin:0;padding:24px 12px;background-color:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1e293b;">
  <div style="max-width:580px;margin:0 auto;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
    <div style="padding:20px 24px;border-bottom:1px solid #e2e8f0;">
      <div style="font-size:18px;font-weight:700;color:#1e293b;margin:0 0 2px 0;">GVK Resorts</div>
      <div style="font-size:13px;color:#64748b;margin:0;">Reservation Update &bull; ${escapeHtml(bookingRef)}</div>
    </div>

    <div style="padding:24px;">
      <p style="margin:0 0 12px 0;font-size:15px;line-height:1.6;color:#0f172a;">Dear ${escapeHtml(guestName)},</p>
      <p style="margin:0 0 16px 0;font-size:14px;line-height:1.6;color:#334155;">
        We are sorry to inform you that your reservation (<strong>${escapeHtml(bookingRef)}</strong>) at GVK Resorts has been cancelled due to the reason below.
      </p>

      <div style="background-color:#f8fafc;border-left:3px solid #94a3b8;padding:12px 14px;margin:0 0 20px 0;border-radius:4px;">
        <div style="font-size:12px;font-weight:600;color:#475569;margin-bottom:4px;">Cancellation Reason</div>
        <div style="font-size:14px;color:#0f172a;line-height:1.5;">${escapeHtml(cancelReason)}</div>
      </div>

      <div style="border:1px solid #e2e8f0;border-radius:6px;padding:16px;margin:0 0 14px 0;">
        <div style="font-size:14px;font-weight:600;color:#7c510a;margin-bottom:6px;">Option 1: Choose Another Date &amp; Book the Resort</div>
        <p style="margin:0 0 14px 0;font-size:13.5px;line-height:1.55;color:#475569;">
          You can pick another available date and book GVK Resorts directly online:
        </p>
        <a href="${escapeHtml(targetBookingUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:10px 20px;border-radius:6px;background-color:#7c510a;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;">Book Now</a>
      </div>

      <div style="border:1px solid #e2e8f0;border-radius:6px;padding:16px;margin:0 0 20px 0;">
        <div style="font-size:14px;font-weight:600;color:#1e293b;margin-bottom:6px;">${
          amountPaidNum > 0
            ? `Option 2: Bank Account Details for Refund (₹${escapeHtml(amountPaidFormatted)})`
            : 'Option 2: Bank Account Details for Refund'
        }</div>
        <p style="margin:0 0 10px 0;font-size:13.5px;line-height:1.55;color:#475569;">
          ${refundDescHtml}
        </p>
        <ul style="margin:0;padding-left:18px;font-size:13.5px;color:#334155;line-height:1.65;">
          <li>Account Holder Name</li>
          <li>Bank Name &amp; Branch</li>
          <li>Account Number</li>
          <li>IFSC Code</li>
          <li>UPI ID (Optional)</li>
        </ul>
      </div>

      <table style="width:100%;border-collapse:collapse;margin:0 0 18px 0;font-size:13.5px;">
        <tr><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#64748b;width:150px;">Booking Reference</td><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#0f172a;font-weight:600;">${escapeHtml(bookingRef)}</td></tr>
        <tr><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Experience</td><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#0f172a;">${escapeHtml(experienceTitle)}</td></tr>
        <tr><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Stay Dates</td><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#0f172a;">${escapeHtml(formattedDate)} (${escapeHtml(duration)})</td></tr>
        <tr><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Guests</td><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#0f172a;">${escapeHtml(guestCount)} Guests</td></tr>
        <tr><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Amount Paid</td><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#0f172a;">₹${escapeHtml(amountPaidFormatted)}</td></tr>
        <tr><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#64748b;">Status</td><td style="padding:7px 0;border-bottom:1px solid #f1f5f9;color:#b91c1c;font-weight:600;">Cancelled</td></tr>
        <tr><td style="padding:7px 0;color:#64748b;">Updated On (IST)</td><td style="padding:7px 0;color:#0f172a;">${escapeHtml(cancelledAtStr)}</td></tr>
      </table>

      <p style="margin:0;font-size:13.5px;line-height:1.6;color:#475569;">
        Warm regards,<br>
        <strong style="color:#0f172a;">${escapeHtml(cancelledBy)}</strong><br>
        GVK Resorts
      </p>
    </div>

    <div style="padding:14px 24px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
      GVK Resorts &bull; Phone / WhatsApp: +91 63028 48001 &bull; Email: ${escapeHtml(resortReplyEmail)}
    </div>
  </div>
</body>
</html>`;

  return await dispatchEmail({
    to: customerEmail,
    force: true,
    customerFacing: true,
    subject: `Your GVK Resorts booking (${bookingRef}) has been cancelled`,
    text: plainText,
    html: htmlContent,
    replyTo: resortReplyEmail,
    formData: {
      Type: 'Booking Cancellation Notice to Customer',
      Booking_Reference: bookingRef,
      Guest_Name: guestName,
      Customer_Email: customerEmail,
      Cancellation_Reason: cancelReason,
      Amount_Paid: `₹${amountPaidFormatted}`,
      Book_Now_URL: targetBookingUrl,
      Reply_To_Resort_Email: resortReplyEmail,
      Cancelled_At_IST: cancelledAtStr,
    },
  });
}

export async function sendTestEmailAlert(targetEmail) {
  const nowStr = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  const recipient = (targetEmail || (await resolveEmailConfig()).alertEmail || DEFAULT_ALERT_EMAIL).trim();
  return await dispatchEmail({
    to: recipient,
    force: true,
    subject: `GVK Resorts Email Alert Test (${nowStr} IST)`,
    text: `Hello,\n\nThis is a test notification from GVK Resorts Admin Console confirming automatic booking and enquiry alerts are connected to ${recipient}.\n\nSent at: ${nowStr} IST`,
    html: `<div style="font-family:Arial,sans-serif;max-width:520px;margin:0 auto;border:1px solid #e5e5e5;border-radius:10px;padding:24px;background:#ffffff;color:#20242b;"><h2 style="margin:0 0 10px 0;color:#253775;">GVK Resorts Email Test</h2><p style="margin:0 0 12px 0;font-size:14px;line-height:1.5;">Automatic email alerts for website bookings and enquiries are connected to <strong>${escapeHtml(recipient)}</strong>.</p><p style="margin:0;font-size:12px;color:#737373;">Sent at: ${escapeHtml(nowStr)} (Asia/Kolkata IST)</p></div>`,
    formData: {
      Type: 'Admin Settings Email Connection Test',
      Target_Recipient: recipient,
      Sent_At_IST: nowStr,
      Resort: 'GVK Resorts (Warangal)',
    },
  });
}
