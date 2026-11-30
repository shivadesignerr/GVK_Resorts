import nodemailer from 'nodemailer';

// Get target recipient email (resort owner / admin)
export function getAdminEmail() {
  return process.env.RESORT_ADMIN_EMAIL || process.env.EMAIL_USER || 'shivamudhiraj2610@gmail.com';
}

// Create Nodemailer Transporter
function getTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    return null;
  }

  // If custom SMTP host provided (e.g. Hostinger, cPanel, Zoho)
  if (process.env.SMTP_HOST) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE === 'false' ? false : true,
      auth: { user, pass },
    });
  }

  // Default to standard Gmail service
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
  });
}

/**
 * Fallback direct email delivery via FormSubmit
 * Delivers formatted emails directly to admin email without requiring an SMTP password
 */
async function sendViaFormSubmit(subject, data) {
  const adminEmail = getAdminEmail();
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${adminEmail}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Referer': 'https://gvkresorts.com',
        'Origin': 'https://gvkresorts.com',
      },
      body: JSON.stringify({
        _subject: subject,
        _template: 'table',
        ...data,
      }),
    });
    const result = await res.json();
    console.log(`[Email Service (FormSubmit)] Delivery status for ${adminEmail}:`, result);
    return result.success === 'true' || result.success === true;
  } catch (err) {
    console.error(`[Email Service (FormSubmit)] Error:`, err);
    return false;
  }
}

/**
 * Send automated email alert when a guest submits a Contact Enquiry
 */
export async function sendEnquiryEmailAlert(enquiry) {
  const adminEmail = getAdminEmail();
  const guestName = enquiry.fullName || 'Guest';
  const phone = enquiry.phone || 'N/A';
  const cleanPhone = phone.replace(/\D/g, '').slice(-10);
  const email = enquiry.email || 'N/A';
  const message = enquiry.message || '';
  const dateStr = enquiry.createdAt
    ? new Date(enquiry.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    : new Date().toLocaleString('en-IN');

  const transporter = getTransporter();

  const plainText = `🌴 NEW RESORT ENQUIRY - GVK RESORTS 🌴
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Guest Name:    ${guestName}
Phone Number:  ${phone}
Email Address: ${email}
Received At:   ${dateStr}

Enquiry Message:
"${message}"
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Click to Call: tel:+91${cleanPhone}
Click to WhatsApp: https://wa.me/91${cleanPhone}
`;

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f7f5ef; margin: 0; padding: 24px 12px; color: #20242b; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e8e4db; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
    .header { background: #20242b; color: #ffffff; padding: 28px 24px; text-align: center; border-bottom: 3px solid #7c510a; }
    .header h1 { margin: 0 0 6px 0; font-size: 22px; font-weight: 600; letter-spacing: 1px; color: #ffffff; }
    .header p { margin: 0; font-size: 13px; color: #ffc881; text-transform: uppercase; letter-spacing: 0.1em; }
    .content { padding: 28px 24px; }
    .badge { display: inline-block; background: #faf5eb; color: #7c510a; border: 1px solid #7c510a; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 4px; text-transform: uppercase; margin-bottom: 16px; }
    .info-table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    .info-table td { padding: 10px 0; border-bottom: 1px solid #f0ede6; font-size: 14px; }
    .info-table .label { font-weight: 600; color: #4f5661; width: 140px; }
    .info-table .value { color: #20242b; }
    .message-box { background: #fbf9f5; border-left: 4px solid #7c510a; padding: 16px; border-radius: 4px; margin-bottom: 24px; font-style: italic; color: #374151; font-size: 15px; line-height: 1.6; }
    .btn { display: inline-block; padding: 12px 20px; border-radius: 4px; font-size: 13px; font-weight: 600; text-decoration: none; text-align: center; text-transform: uppercase; letter-spacing: 0.5px; }
    .btn-call { background: #20242b; color: #ffffff !important; }
    .btn-wa { background: #25D366; color: #ffffff !important; }
    .btn-reply { background: #7c510a; color: #ffffff !important; }
    .footer { background: #fbf9f5; border-top: 1px solid #e8e4db; padding: 16px 24px; text-align: center; font-size: 12px; color: #6b7280; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>GVK RESORTS</h1>
      <p>🌴 New Guest Enquiry Received</p>
    </div>
    <div class="content">
      <div class="badge">Contact Form Enquiry</div>
      <p style="font-size: 16px; margin: 0 0 18px 0; color: #20242b;">A new enquiry has been submitted on the GVK Resorts website:</p>
      
      <table class="info-table">
        <tr>
          <td class="label">Guest Name:</td>
          <td class="value"><strong>${guestName}</strong></td>
        </tr>
        <tr>
          <td class="label">Phone Number:</td>
          <td class="value"><a href="tel:+91${cleanPhone}" style="color: #7c510a; font-weight: 600; text-decoration: none;">+91 ${cleanPhone}</a></td>
        </tr>
        <tr>
          <td class="label">Email Address:</td>
          <td class="value"><a href="mailto:${email}" style="color: #20242b; text-decoration: none;">${email}</a></td>
        </tr>
        <tr>
          <td class="label">Received Date:</td>
          <td class="value">${dateStr}</td>
        </tr>
      </table>

      <div style="font-weight: 600; font-size: 14px; margin-bottom: 8px; color: #20242b;">Enquiry Message:</div>
      <div class="message-box">
        "${message.replace(/\n/g, '<br>')}"
      </div>

      <div style="margin-top: 20px;">
        <a href="tel:+91${cleanPhone}" class="btn btn-call" style="margin-right: 8px; margin-bottom: 8px;">📞 Call Guest</a>
        <a href="https://wa.me/91${cleanPhone}?text=Hello%20${encodeURIComponent(guestName)}%2C%20thank%20you%20for%20contacting%20GVK%20Resorts." class="btn btn-wa" style="margin-right: 8px; margin-bottom: 8px;">💬 Chat on WhatsApp</a>
        <a href="mailto:${email}?subject=Re%3A%20Enquiry%20at%20GVK%20Resorts" class="btn btn-reply" style="margin-bottom: 8px;">✉️ Reply via Email</a>
      </div>
    </div>
    <div class="footer">
      Recorded automatically in MongoDB (GVKResorts) • Resort Helpline: +91 6302848001
    </div>
  </div>
</body>
</html>
`;

  // 1. Try Nodemailer if configured
  if (transporter) {
    try {
      const info = await transporter.sendMail({
        from: `"GVK Resorts" <${process.env.EMAIL_USER}>`,
        to: adminEmail,
        subject: `🌴 New Resort Enquiry: ${guestName} (${phone})`,
        text: plainText,
        html: htmlContent,
      });
      console.log(`[Email Service] Enquiry email sent to ${adminEmail} (MsgID: ${info.messageId})`);
      return true;
    } catch (err) {
      console.error(`[Email Service] Nodemailer failed, falling back to FormSubmit:`, err);
    }
  }

  // 2. Direct serverless email dispatch via FormSubmit
  return await sendViaFormSubmit(`🌴 New Resort Enquiry: ${guestName} (${phone})`, {
    Type: 'Website Contact Enquiry',
    Guest_Name: guestName,
    Phone_Number: phone,
    Click_To_Call: `tel:+91${cleanPhone}`,
    WhatsApp_Link: `https://wa.me/91${cleanPhone}`,
    Guest_Email: email,
    Enquiry_Message: message,
    Received_At: dateStr,
    Resort: 'GVK Resorts (Warangal)',
  });
}

/**
 * Send automated email alert when a guest completes a Booking Reservation
 */
export async function sendBookingEmailAlert(booking) {
  const adminEmail = getAdminEmail();
  const guestName = booking.guestName || 'Guest';
  const phone = booking.phone || 'N/A';
  const cleanPhone = phone.replace(/\D/g, '').slice(-10);
  const email = booking.email || 'N/A';
  const bookingRef = booking.bookingRef || 'GVK-RESERVATION';
  const txnId = booking.transactionId || 'TXN-CONFIRMED';
  const experienceTitle = booking.experienceTitle || 'Resort Stay';
  const formattedDate = booking.formattedDate || booking.date || 'Scheduled Date';
  const duration = booking.duration || 'Day Visit';
  const guestCount = booking.guestCount || 1;
  const totalAmount = Number(booking.totalAmount || 0).toLocaleString('en-IN');
  const amountPaid = Number(booking.amountPaid || 0).toLocaleString('en-IN');
  const remainingAmount = Number(booking.remainingAmount || 0).toLocaleString('en-IN');
  const paymentOption = booking.paymentOption === 'advance' ? 'Advance Payment' : 'Full Payment';
  const paymentMethod = (booking.paymentMethod || 'standard').toUpperCase();
  const dateStr = booking.createdAt
    ? new Date(booking.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
    : new Date().toLocaleString('en-IN');

  const transporter = getTransporter();

  const plainText = `🎉 NEW CONFIRMED BOOKING - GVK RESORTS 🎉
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Booking Reference: ${bookingRef}
Transaction ID:    ${txnId}
Experience:        ${experienceTitle}
Dates / Stay:      ${formattedDate} (${duration})
Guest Count:       ${guestCount} Guests

PAYMENT SUMMARY:
Total Amount:      ₹${totalAmount}
Amount Paid:       ₹${amountPaid} (${paymentOption})
Remaining Balance: ₹${remainingAmount}
Payment Method:    ${paymentMethod}

GUEST CONTACT:
Name:              ${guestName}
Phone Number:      ${phone}
Email Address:     ${email}
Booking Date:      ${dateStr}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Click to Call: tel:+91${cleanPhone}
Click to WhatsApp: https://wa.me/91${cleanPhone}
`;

  const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f7f5ef; margin: 0; padding: 24px 12px; color: #20242b; }
    .container { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e8e4db; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.06); }
    .header { background: #166534; color: #ffffff; padding: 28px 24px; text-align: center; border-bottom: 3px solid #7c510a; }
    .header h1 { margin: 0 0 6px 0; font-size: 22px; font-weight: 600; letter-spacing: 1px; color: #ffffff; }
    .header p { margin: 0; font-size: 13px; color: #bbf7d0; text-transform: uppercase; letter-spacing: 0.1em; }
    .content { padding: 28px 24px; }
    .badge { display: inline-block; background: #dcfce7; color: #166534; border: 1px solid #86efac; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 4px; text-transform: uppercase; margin-bottom: 16px; }
    .info-table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
    .info-table td { padding: 9px 0; border-bottom: 1px solid #f0ede6; font-size: 14px; }
    .info-table .label { font-weight: 600; color: #4f5661; width: 160px; }
    .info-table .value { color: #20242b; }
    .price-box { background: #fbf9f5; border: 1px solid #e8e4db; padding: 16px; border-radius: 6px; margin: 18px 0; }
    .btn { display: inline-block; padding: 12px 20px; border-radius: 4px; font-size: 13px; font-weight: 600; text-decoration: none; text-align: center; text-transform: uppercase; letter-spacing: 0.5px; }
    .btn-call { background: #20242b; color: #ffffff !important; }
    .btn-wa { background: #25D366; color: #ffffff !important; }
    .footer { background: #fbf9f5; border-top: 1px solid #e8e4db; padding: 16px 24px; text-align: center; font-size: 12px; color: #6b7280; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>GVK RESORTS</h1>
      <p>🎉 New Confirmed Reservation</p>
    </div>
    <div class="content">
      <div class="badge">Payment Verified & Booking Confirmed</div>
      
      <table class="info-table">
        <tr>
          <td class="label">Booking Reference:</td>
          <td class="value"><strong style="color: #7c510a; font-family: monospace; font-size: 15px;">${bookingRef}</strong></td>
        </tr>
        <tr>
          <td class="label">Transaction ID:</td>
          <td class="value"><code style="font-family: monospace;">${txnId}</code></td>
        </tr>
        <tr>
          <td class="label">Experience Package:</td>
          <td class="value"><strong>${experienceTitle}</strong></td>
        </tr>
        <tr>
          <td class="label">Stay Dates:</td>
          <td class="value">${formattedDate} (${duration})</td>
        </tr>
        <tr>
          <td class="label">Total Guests:</td>
          <td class="value">${guestCount} Guests</td>
        </tr>
      </table>

      <div class="price-box">
        <div style="font-weight: 600; font-size: 13px; color: #7c510a; text-transform: uppercase; margin-bottom: 8px;">Payment Summary</div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 14px;">
          <span>Total Package Amount:</span>
          <strong>₹${totalAmount}</strong>
        </div>
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 15px; color: #166534;">
          <span>Amount Paid (${paymentOption}):</span>
          <strong>₹${amountPaid}</strong>
        </div>
        ${Number(booking.remainingAmount || 0) > 0 ? `
        <div style="display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 14px; color: #7c510a; background: #faf5eb; padding: 4px 6px; border-radius: 3px;">
          <span>Remaining Balance (Pay at Resort):</span>
          <strong>₹${remainingAmount}</strong>
        </div>` : ''}
        <div style="display: flex; justify-content: space-between; font-size: 13px; color: #4f5661; margin-top: 6px; border-top: 1px solid #e8e4db; pt: 4px;">
          <span>Payment Method:</span>
          <span>${paymentMethod}</span>
        </div>
      </div>

      <div style="font-weight: 600; font-size: 14px; margin: 18px 0 8px 0; color: #20242b;">Guest Contact Details:</div>
      <table class="info-table">
        <tr>
          <td class="label">Guest Name:</td>
          <td class="value"><strong>${guestName}</strong></td>
        </tr>
        <tr>
          <td class="label">Phone:</td>
          <td class="value"><a href="tel:+91${cleanPhone}" style="color: #7c510a; font-weight: 600; text-decoration: none;">+91 ${cleanPhone}</a></td>
        </tr>
        <tr>
          <td class="label">Email:</td>
          <td class="value"><a href="mailto:${email}" style="color: #20242b; text-decoration: none;">${email}</a></td>
        </tr>
      </table>

      <div style="margin-top: 20px;">
        <a href="tel:+91${cleanPhone}" class="btn btn-call" style="margin-right: 8px; margin-bottom: 8px;">📞 Call Guest</a>
        <a href="https://wa.me/91${cleanPhone}?text=Hello%20${encodeURIComponent(guestName)}%2C%20thank%20you%20for%20booking%20at%20GVK%20Resorts.%20Your%20Booking%20Reference%20is%20${encodeURIComponent(bookingRef)}." class="btn btn-wa" style="margin-right: 8px; margin-bottom: 8px;">💬 Chat on WhatsApp</a>
      </div>
    </div>
    <div class="footer">
      Recorded automatically in MongoDB (GVKResorts) • Resort Helpline: +91 6302848001
    </div>
  </div>
</body>
</html>
`;

  // 1. Try Nodemailer if configured
  if (transporter) {
    try {
      const info = await transporter.sendMail({
        from: `"GVK Resorts" <${process.env.EMAIL_USER}>`,
        to: adminEmail,
        subject: `🎉 New Confirmed Booking: ${bookingRef} - ${guestName} (₹${amountPaid})`,
        text: plainText,
        html: htmlContent,
      });
      console.log(`[Email Service] Booking confirmation email sent to ${adminEmail} (MsgID: ${info.messageId})`);
      return true;
    } catch (err) {
      console.error(`[Email Service] Nodemailer failed, falling back to FormSubmit:`, err);
    }
  }

  // 2. Direct serverless email dispatch via FormSubmit
  return await sendViaFormSubmit(`🎉 New Confirmed Booking: ${bookingRef} - ${guestName} (₹${amountPaid})`, {
    Type: 'Confirmed Resort Booking',
    Booking_Reference: bookingRef,
    Transaction_ID: txnId,
    Experience_Package: experienceTitle,
    Stay_Dates: `${formattedDate} (${duration})`,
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
    Booking_Date: dateStr,
    Resort: 'GVK Resorts (Warangal)',
  });
}
