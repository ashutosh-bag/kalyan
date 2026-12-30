<?php
/**
 * Self-contained Hostinger SMTP Mail Endpoint (no Composer/vendor required).
 * Receives JSON POST from the static Next.js contact & consultation forms.
 */

header('Content-Type: application/json; charset=UTF-8');

$configPath = __DIR__ . '/mail-config.php';
$config = file_exists($configPath) ? require $configPath : null;

// Optional CORS handling for configured origins
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin && is_array($config) && !empty($config['allowed_origins'])) {
    if (in_array($origin, $config['allowed_origins'], true)) {
        header('Access-Control-Allow-Origin: ' . $origin);
        header('Access-Control-Allow-Methods: POST, OPTIONS');
        header('Access-Control-Allow-Headers: Content-Type');
    }
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed.']);
    exit;
}

if (!is_array($config) || empty($config['smtp_pass']) || $config['smtp_pass'] === 'YOUR_HOSTINGER_EMAIL_PASSWORD') {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Mail service is not configured yet. Please upload mail-config.php with your Hostinger SMTP password, or contact us directly at +91 75040 41040.',
    ]);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Invalid request payload.']);
    exit;
}

// Honeypot anti-spam check
if (!empty($data['website'])) {
    echo json_encode(['success' => true, 'message' => 'Thank you. Your inquiry has been received.']);
    exit;
}

$cleanHeader = function ($str) {
    return trim(str_replace(["\r", "\n", "\0"], ' ', (string) $str));
};

$fullName    = $cleanHeader($data['fullName'] ?? ($data['name'] ?? ''));
$email       = $cleanHeader(strtolower($data['email'] ?? ''));
$phone       = $cleanHeader($data['phone'] ?? 'Not provided');
$projectType = $cleanHeader($data['projectType'] ?? ($data['service'] ?? 'Interior Design Inquiry'));
$budgetRange = $cleanHeader($data['budgetRange'] ?? 'Not specified');
$timeline    = $cleanHeader($data['timeline'] ?? 'Not specified');
$message     = trim((string) ($data['message'] ?? ''));

if (mb_strlen($fullName) < 2) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Please provide a valid full name (minimum 2 characters).']);
    exit;
}

if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Please provide a valid email address.']);
    exit;
}

if (mb_strlen($message) < 5) {
    http_response_code(400);
    echo json_encode(['success' => false, 'error' => 'Please provide brief details about your project.']);
    exit;
}

$submissionId = 'lead_' . time() . '_' . substr(bin2hex(random_bytes(3)), 0, 5);
$receivedAt = gmdate('Y-m-d H:i:s') . ' UTC';

$esc = function ($s) {
    return htmlspecialchars((string) $s, ENT_QUOTES, 'UTF-8');
};

$subject = "New Website Inquiry: {$projectType} — {$fullName}";

$htmlBody = '<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;background:#FAF8F5;padding:24px;color:#1A1815;">'
    . '<div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E6DED4;border-radius:16px;overflow:hidden;">'
    . '<div style="background:#1A1815;padding:20px 24px;color:#FFFFFF;">'
    . '<p style="margin:0;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#E7A97C;font-weight:bold;">Kalyan Design Studio</p>'
    . '<h2 style="margin:6px 0 0;font-size:20px;">New Consultation Inquiry</h2>'
    . '</div>'
    . '<div style="padding:24px;">'
    . '<table style="width:100%;border-collapse:collapse;font-size:14px;">'
    . '<tr><td style="padding:8px 0;color:#68625A;width:140px;"><strong>Reference ID:</strong></td><td style="padding:8px 0;">' . $esc($submissionId) . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#68625A;"><strong>Full Name:</strong></td><td style="padding:8px 0;">' . $esc($fullName) . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#68625A;"><strong>Phone / WhatsApp:</strong></td><td style="padding:8px 0;">' . $esc($phone) . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#68625A;"><strong>Email:</strong></td><td style="padding:8px 0;">' . $esc($email ?: 'Not provided') . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#68625A;"><strong>Project / Service:</strong></td><td style="padding:8px 0;">' . $esc($projectType) . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#68625A;"><strong>Budget Range:</strong></td><td style="padding:8px 0;">' . $esc($budgetRange) . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#68625A;"><strong>Timeline:</strong></td><td style="padding:8px 0;">' . $esc($timeline) . '</td></tr>'
    . '</table>'
    . '<div style="margin-top:18px;padding:16px;background:#FAF7F2;border-left:4px solid #9C5427;border-radius:8px;">'
    . '<p style="margin:0 0 6px;font-size:12px;text-transform:uppercase;letter-spacing:1px;color:#9C5427;font-weight:bold;">Project Details</p>'
    . '<p style="margin:0;font-size:14px;line-height:1.6;white-space:pre-line;">' . $esc($message) . '</p>'
    . '</div>'
    . '<p style="margin:18px 0 0;font-size:11px;color:#7D6858;">Received on ' . $esc($receivedAt) . ' via kalyandesignstudio.com</p>'
    . '</div></div></body></html>';

$plainBody = "New Consultation Inquiry — Kalyan Design Studio\n"
    . "------------------------------------------------\n"
    . "Reference ID: {$submissionId}\n"
    . "Name: {$fullName}\n"
    . "Phone: {$phone}\n"
    . "Email: " . ($email ?: 'Not provided') . "\n"
    . "Project / Service: {$projectType}\n"
    . "Budget Range: {$budgetRange}\n"
    . "Timeline: {$timeline}\n"
    . "Received: {$receivedAt}\n\n"
    . "Project Details:\n{$message}\n";

function smtpRead($fp) {
    $res = '';
    while (($line = fgets($fp, 515)) !== false) {
        $res .= $line;
        if (isset($line[3]) && $line[3] === ' ') {
            break;
        }
    }
    return $res;
}

function smtpCmd($fp, $cmd, $expectedCodes) {
    fwrite($fp, $cmd . "\r\n");
    $resp = smtpRead($fp);
    $code = (int) substr($resp, 0, 3);
    if (!in_array($code, (array) $expectedCodes, true)) {
        throw new Exception("SMTP error after command: {$resp}");
    }
    return $resp;
}

function sendViaHostingerSmtp($cfg, $subject, $htmlBody, $plainBody, $replyToEmail, $replyToName) {
    $host = $cfg['smtp_host'] ?? 'smtp.hostinger.com';
    $port = (int) ($cfg['smtp_port'] ?? 465);
    $secure = strtolower($cfg['smtp_secure'] ?? 'ssl');
    $user = $cfg['smtp_user'];
    $pass = $cfg['smtp_pass'];
    $fromEmail = $cfg['from_email'] ?? $user;
    $fromName = $cfg['from_name'] ?? 'Kalyan Design Studio Website';
    $toEmail = $cfg['to_email'] ?? $user;
    $ccEmail = trim((string) ($cfg['cc_email'] ?? ''));

    $remote = ($secure === 'ssl' ? 'ssl://' : '') . $host . ':' . $port;
    $ctx = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
        ],
    ]);

    $fp = @stream_socket_client($remote, $errno, $errstr, 15, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) {
        throw new Exception("Could not connect to SMTP server ({$errno}): {$errstr}");
    }
    stream_set_timeout($fp, 15);

    $greeting = smtpRead($fp);
    if ((int) substr($greeting, 0, 3) !== 220) {
        fclose($fp);
        throw new Exception("Unexpected SMTP greeting: {$greeting}");
    }

    $domain = $_SERVER['SERVER_NAME'] ?? 'kalyandesignstudio.com';
    smtpCmd($fp, "EHLO {$domain}", [250]);

    if ($secure === 'tls') {
        smtpCmd($fp, 'STARTTLS', [220]);
        if (!stream_socket_enable_crypto($fp, true, STREAM_CRYPTO_METHOD_TLS_CLIENT)) {
            fclose($fp);
            throw new Exception('Failed to enable TLS encryption.');
        }
        smtpCmd($fp, "EHLO {$domain}", [250]);
    }

    smtpCmd($fp, 'AUTH LOGIN', [334]);
    smtpCmd($fp, base64_encode($user), [334]);
    smtpCmd($fp, base64_encode($pass), [235]);

    smtpCmd($fp, "MAIL FROM:<{$fromEmail}>", [250]);
    smtpCmd($fp, "RCPT TO:<{$toEmail}>", [250, 251]);
    if ($ccEmail && filter_var($ccEmail, FILTER_VALIDATE_EMAIL)) {
        smtpCmd($fp, "RCPT TO:<{$ccEmail}>", [250, 251]);
    }

    smtpCmd($fp, 'DATA', [354]);

    $boundary = 'kds_' . md5(uniqid('', true));
    $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $encodedFromName = '=?UTF-8?B?' . base64_encode($fromName) . '?=';

    $headers = [
        "From: {$encodedFromName} <{$fromEmail}>",
        "To: <{$toEmail}>",
    ];
    if ($ccEmail && filter_var($ccEmail, FILTER_VALIDATE_EMAIL)) {
        $headers[] = "Cc: <{$ccEmail}>";
    }
    if ($replyToEmail && filter_var($replyToEmail, FILTER_VALIDATE_EMAIL)) {
        $encodedReplyName = '=?UTF-8?B?' . base64_encode($replyToName ?: $replyToEmail) . '?=';
        $headers[] = "Reply-To: {$encodedReplyName} <{$replyToEmail}>";
    }
    $headers[] = "Subject: {$encodedSubject}";
    $headers[] = 'Date: ' . date('r');
    $headers[] = 'MIME-Version: 1.0';
    $headers[] = "Content-Type: multipart/alternative; boundary=\"{$boundary}\"";

    $mime = implode("\r\n", $headers) . "\r\n\r\n"
        . "--{$boundary}\r\n"
        . "Content-Type: text/plain; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($plainBody)) . "\r\n"
        . "--{$boundary}\r\n"
        . "Content-Type: text/html; charset=UTF-8\r\n"
        . "Content-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($htmlBody)) . "\r\n"
        . "--{$boundary}--\r\n.";

    smtpCmd($fp, $mime, [250]);
    fwrite($fp, "QUIT\r\n");
    fclose($fp);
}

try {
    sendViaHostingerSmtp($config, $subject, $htmlBody, $plainBody, $email, $fullName);
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your inquiry has been sent to our team. We will contact you within 24 hours.',
        'data' => [
            'submissionId' => $submissionId,
            'receivedAt' => $receivedAt,
        ],
    ]);
} catch (Exception $e) {
    error_log('[KDS Mail Error] ' . $e->getMessage());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Could not send email right now. Please call us directly at +91 75040 41040 or email info@kalyandesignstudio.com.',
    ]);
}
