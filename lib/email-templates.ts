// Email template for contact form submissions
export interface ContactFormEmailData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

// HTML template for contact form notification (to admin)
export const getAdminNotificationEmail = (data: ContactFormEmailData): string => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Submission</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f5f5f5;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 20px auto;
      background-color: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    .header {
      background: linear-gradient(135deg, #2a3f6e 0%, #4a5f8e 100%);
      color: #ffffff;
      padding: 30px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 600;
    }
    .content {
      padding: 30px 20px;
    }
    .field {
      margin-bottom: 20px;
      border-bottom: 1px solid #e8e8e8;
      padding-bottom: 15px;
    }
    .field:last-child {
      border-bottom: none;
    }
    .field-label {
      font-size: 12px;
      text-transform: uppercase;
      color: #888;
      font-weight: 600;
      margin-bottom: 5px;
    }
    .field-value {
      font-size: 16px;
      color: #333;
      word-wrap: break-word;
    }
    .message-box {
      background-color: #f9f9f9;
      border-left: 4px solid #d4a574;
      padding: 15px;
      border-radius: 4px;
      margin-top: 10px;
    }
    .footer {
      background-color: #f9f9f9;
      padding: 20px;
      text-align: center;
      font-size: 12px;
      color: #888;
      border-top: 1px solid #e8e8e8;
    }
    .cta-button {
      display: inline-block;
      margin-top: 20px;
      padding: 12px 24px;
      background-color: #d4a574;
      color: #ffffff;
      text-decoration: none;
      border-radius: 6px;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✉️ New Contact Form Submission</h1>
    </div>
    <div class="content">
      <div class="field">
        <div class="field-label">Name</div>
        <div class="field-value">${data.name}</div>
      </div>
      <div class="field">
        <div class="field-label">Email</div>
        <div class="field-value">
          <a href="mailto:${data.email}" style="color: #2a3f6e;">${data.email}</a>
        </div>
      </div>
      ${data.phone ? `
      <div class="field">
        <div class="field-label">Phone</div>
        <div class="field-value">
          <a href="tel:${data.phone.replace(/\s/g, '')}" style="color: #2a3f6e;">${data.phone}</a>
        </div>
      </div>
      ` : ''}
      <div class="field">
        <div class="field-label">Message</div>
        <div class="message-box">
          ${data.message.replace(/\n/g, '<br>')}
        </div>
      </div>
      <a href="mailto:${data.email}" class="cta-button">Reply to ${data.name}</a>
    </div>
    <div class="footer">
      <p>This email was sent from the ASZ Stichting contact form</p>
      <p>Received on ${new Date().toLocaleString('en-US', { 
        dateStyle: 'full', 
        timeStyle: 'short' 
      })}</p>
    </div>
  </div>
</body>
</html>
  `.trim();
};

// HTML template for customer confirmation (to customer)
export const getCustomerConfirmationEmail = (data: ContactFormEmailData): string => {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Contacting Us</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f5f5f5;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 20px auto;
      background-color: #ffffff;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    .header {
      background: linear-gradient(135deg, #2a3f6e 0%, #4a5f8e 100%);
      color: #ffffff;
      padding: 40px 20px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 600;
    }
    .content {
      padding: 40px 30px;
    }
    .greeting {
      font-size: 18px;
      margin-bottom: 20px;
      color: #2a3f6e;
    }
    .message {
      font-size: 16px;
      color: #555;
      margin-bottom: 20px;
    }
    .highlight-box {
      background-color: #f9f9f9;
      border-left: 4px solid #d4a574;
      padding: 20px;
      margin: 30px 0;
      border-radius: 4px;
    }
    .contact-info {
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e8e8e8;
    }
    .contact-item {
      margin: 10px 0;
      font-size: 14px;
    }
    .contact-item strong {
      color: #2a3f6e;
    }
    .footer {
      background-color: #f9f9f9;
      padding: 30px 20px;
      text-align: center;
      font-size: 12px;
      color: #888;
      border-top: 1px solid #e8e8e8;
    }
    .social-links {
      margin-top: 15px;
    }
    .social-links a {
      margin: 0 10px;
      color: #d4a574;
      text-decoration: none;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>✨ Thank You for Reaching Out!</h1>
    </div>
    <div class="content">
      <div class="greeting">
        Dear ${data.name},
      </div>
      <div class="message">
        Thank you for contacting <strong>ASZ Stichting</strong>. We have received your message and appreciate you taking the time to reach out to us.
      </div>
      <div class="highlight-box">
        <strong>⏰ What's Next?</strong><br>
        Our team will review your inquiry and get back to you within <strong>24 hours</strong>. We're committed to providing you with the best bespoke tailoring experience.
      </div>
      <div class="message">
        <strong>Your Message:</strong><br>
        <em>"${data.message.substring(0, 150)}${data.message.length > 150 ? '...' : ''}"</em>
      </div>
      <div class="contact-info">
        <strong>Need immediate assistance?</strong>
        <div class="contact-item">
          📞 <strong>Phone:</strong> <a href="tel:+923250802070" style="color: #2a3f6e; text-decoration: none;">+92 325 0802070</a>
        </div>
        <div class="contact-item">
          ✉️ <strong>Email:</strong> <a href="mailto:info@aszstichting.com" style="color: #2a3f6e; text-decoration: none;">info@aszstichting.com</a>
        </div>
        <div class="contact-item">
          💬 <strong>WhatsApp:</strong> <a href="https://wa.me/923250802070" style="color: #2a3f6e; text-decoration: none;">Chat with us</a>
        </div>
      </div>
    </div>
    <div class="footer">
      <p><strong>ASZ Stichting</strong> - Bespoke Tailoring Excellence</p>
      <p>Karachi, Sindh, Pakistan</p>
      <p>Mon-Sat: 9AM - 7PM | Sun: Closed</p>
      <div class="social-links">
        <a href="#">Facebook</a> •
        <a href="#">Instagram</a> •
        <a href="#">Twitter</a>
      </div>
      <p style="margin-top: 15px; font-size: 11px;">
        This is an automated confirmation email. Please do not reply directly to this message.
      </p>
    </div>
  </div>
</body>
</html>
  `.trim();
};

// Plain text versions (fallback)
export const getAdminNotificationText = (data: ContactFormEmailData): string => {
  return `
NEW CONTACT FORM SUBMISSION
===========================

Name: ${data.name}
Email: ${data.email}
${data.phone ? `Phone: ${data.phone}` : ''}

Message:
${data.message}

---
Received on ${new Date().toLocaleString()}
  `.trim();
};

export const getCustomerConfirmationText = (data: ContactFormEmailData): string => {
  return `
Dear ${data.name},

Thank you for contacting ASZ Stichting. We have received your message and appreciate you taking the time to reach out to us.

Our team will review your inquiry and get back to you within 24 hours.

Your Message:
"${data.message}"

Need immediate assistance?
Phone: +92 325 0802070
Email: info@aszstichting.com
WhatsApp: https://wa.me/923250802070

---
ASZ Stichting - Bespoke Tailoring Excellence
Karachi, Sindh, Pakistan
Mon-Sat: 9AM - 7PM | Sun: Closed
  `.trim();
};
