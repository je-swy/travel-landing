<?php
// save.php — Receives AJAX form data,
// writes tab-separated row to data.tsv

header('Content-Type: application/json; charset=utf-8');

// Allow only POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['status' => 'error', 'message' => 'Method not allowed']);
    exit;
}

// ── Sanitize & validate input ─────────────
function clean(string $value): string {
    return htmlspecialchars(strip_tags(trim($value)), ENT_QUOTES, 'UTF-8');
}

$firstName = clean($_POST['first_name'] ?? '');
$lastName  = clean($_POST['last_name']  ?? '');
$phone     = clean($_POST['phone']      ?? '');
$email     = clean($_POST['email']      ?? '');

// Basic validation
$errors = [];
if (empty($firstName)) $errors[] = 'first_name is required';
if (empty($lastName))  $errors[] = 'last_name is required';
if (empty($phone))     $errors[] = 'phone is required';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email is invalid';

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['status' => 'error', 'errors' => $errors]);
    exit;
}

// ── Build TSV row ─────────────────────────
$timestamp = date('Y-m-d H:i:s');
$ip        = $_SERVER['REMOTE_ADDR'] ?? '';

// Escape any tabs inside the values (just in case)
$row = implode("\t", [
    $timestamp,
    $firstName,
    $lastName,
    $phone,
    $email,
    $ip,
]) . PHP_EOL;

// ── Write to data.tsv ─────────────────────
$file = __DIR__ . '/data.tsv';

// Add header line if file is new
if (!file_exists($file) || filesize($file) === 0) {
    $header = implode("\t", ['timestamp', 'first_name', 'last_name', 'phone', 'email', 'ip']) . PHP_EOL;
    file_put_contents($file, $header, LOCK_EX);
}

$result = file_put_contents($file, $row, FILE_APPEND | LOCK_EX);

if ($result === false) {
    http_response_code(500);
    echo json_encode(['status' => 'error', 'message' => 'Could not write to file']);
    exit;
}

// ── Success ───────────────────────────────
http_response_code(200);
echo json_encode(['status' => 'ok', 'message' => 'Data saved successfully']);
