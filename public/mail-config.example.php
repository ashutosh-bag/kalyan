<?php
/**
 * Hostinger SMTP Configuration Template
 * ------------------------------------------------------------------
 * 1. Copy this file to: mail-config.php (same folder on Hostinger).
 * 2. Fill in your actual Hostinger mailbox password in mail-config.php.
 * 3. NEVER commit mail-config.php to GitHub (it is listed in .gitignore).
 */

return [
    'smtp_host'   => 'smtp.hostinger.com',
    'smtp_port'   => 465, // 465 = SSL (recommended on Hostinger), 587 = STARTTLS
    'smtp_secure' => 'ssl', // 'ssl' or 'tls'
    'smtp_user'   => 'info@kalyandesignstudio.com', // Your Hostinger email address
    'smtp_pass'   => 'YOUR_HOSTINGER_EMAIL_PASSWORD', // Mailbox password (set privately!)
    'from_email'  => 'info@kalyandesignstudio.com',
    'from_name'   => 'Kalyan Design Studio Website',
    'to_email'    => 'info@kalyandesignstudio.com', // Client inbox receiving leads
    'cc_email'    => '', // Optional CC email (leave empty if not needed)
    'allowed_origins' => [
        'https://kalyandesignstudio.com',
        'https://www.kalyandesignstudio.com',
    ],
];
