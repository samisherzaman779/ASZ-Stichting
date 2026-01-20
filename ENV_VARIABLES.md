# ===========================================
# SMTP EMAIL CONFIGURATION
# ===========================================
# Required: Your SMTP server details for sending emails

# SMTP Server hostname (e.g., smtp.gmail.com, smtp-mail.outlook.com, mail.yourhost.com)
SMTP_HOST=smtp.example.com

# SMTP Server port (Common: 465 for SSL, 587 for TLS, 25 for non-secure)
SMTP_PORT=587

# Use secure connection (true for port 465, false for port 587)
SMTP_SECURE=false

# SMTP Authentication credentials
SMTP_USER=your-email@example.com
SMTP_PASSWORD=your-smtp-password

# Email sender information
SMTP_FROM_NAME=ASZ Stichting
SMTP_FROM_EMAIL=info@aszstichting.com

# Admin email address (where contact form submissions are sent)
ADMIN_EMAIL=info@aszstichting.com


# ===========================================
# COMMON SMTP PROVIDERS EXAMPLES
# ===========================================

# --- Gmail ---
# SMTP_HOST=smtp.gmail.com
# SMTP_PORT=587
# SMTP_SECURE=false
# SMTP_USER=your-email@gmail.com
# SMTP_PASSWORD=your-app-specific-password
# Note: You need to generate an App Password in Google Account settings
# https://support.google.com/accounts/answer/185833

# --- Outlook/Hotmail ---
# SMTP_HOST=smtp-mail.outlook.com
# SMTP_PORT=587
# SMTP_SECURE=false
# SMTP_USER=your-email@outlook.com
# SMTP_PASSWORD=your-password

# --- Yahoo Mail ---
# SMTP_HOST=smtp.mail.yahoo.com
# SMTP_PORT=587
# SMTP_SECURE=false
# SMTP_USER=your-email@yahoo.com
# SMTP_PASSWORD=your-app-password

# --- Custom Domain (cPanel/Hostinger/etc) ---
# SMTP_HOST=mail.yourdomain.com
# SMTP_PORT=587
# SMTP_SECURE=false
# SMTP_USER=info@yourdomain.com
# SMTP_PASSWORD=your-email-password

# --- SendGrid ---
# SMTP_HOST=smtp.sendgrid.net
# SMTP_PORT=587
# SMTP_SECURE=false
# SMTP_USER=apikey
# SMTP_PASSWORD=your-sendgrid-api-key

# --- Mailgun ---
# SMTP_HOST=smtp.mailgun.org
# SMTP_PORT=587
# SMTP_SECURE=false
# SMTP_USER=postmaster@your-domain.mailgun.org
# SMTP_PASSWORD=your-mailgun-smtp-password
