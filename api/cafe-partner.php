<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli(
    "localhost",
    "DB_USERNAME",
    "DB_PASSWORD",
    "DB_NAME"
);

if ($conn->connect_error) {
    die(json_encode([
        "success" => false,
        "message" => "Database connection failed"
    ]));
}

$data = json_decode(file_get_contents("php://input"), true);

$cafe_name = $conn->real_escape_string($data["cafe_name"]);
$owner_name = $conn->real_escape_string($data["owner_name"]);
$phone = $conn->real_escape_string($data["phone"]);
$email = $conn->real_escape_string($data["email"]);
$address = $conn->real_escape_string($data["address"]);
$website = $conn->real_escape_string($data["website"]);

$cafe_type = $conn->real_escape_string($data["cafe_type"]);

$daily_coffee = $conn->real_escape_string($data["daily_coffee"]);
$cup_size = $conn->real_escape_string($data["cup_size"]);
$monthly_usage = $conn->real_escape_string($data["monthly_usage"]);
$sponsored = $conn->real_escape_string($data["sponsored"]);

$branded_cups = $conn->real_escape_string($data["branded_cups"]);
$logo_feature = $conn->real_escape_string($data["logo_feature"]);

$assets = $conn->real_escape_string($data["assets"]);

$reason = $conn->real_escape_string($data["reason"]);

$sql = "
INSERT INTO cafe_partners (
    cafe_name,
    owner_name,
    phone,
    email,
    address,
    website,
    cafe_type,
    daily_coffee,
    cup_size,
    monthly_usage,
    sponsored,
    branded_cups,
    logo_feature,
    assets,
    reason
)
VALUES (
    '$cafe_name',
    '$owner_name',
    '$phone',
    '$email',
    '$address',
    '$website',
    '$cafe_type',
    '$daily_coffee',
    '$cup_size',
    '$monthly_usage',
    '$sponsored',
    '$branded_cups',
    '$logo_feature',
    '$assets',
    '$reason'
)
";

if ($conn->query($sql)) {

    $to = "info@sipmedia.com.au";

    $subject = "New Cafe Partnership Application";

    $message = "
Cafe Name: $cafe_name

Owner: $owner_name

Phone: $phone

Email: $email

Address: $address

Website: $website

Cafe Type: $cafe_type

Daily Coffee Sales: $daily_coffee

Cup Size: $cup_size

Monthly Usage: $monthly_usage

Sponsored Branding: $sponsored

Branded Cups: $branded_cups

Logo Feature: $logo_feature

Assets: $assets

Reason:

$reason
";

    mail($to, $subject, $message);

    echo json_encode([
        "success" => true
    ]);

} else {

    echo json_encode([
        "success" => false
    ]);
}

$conn->close();
?>