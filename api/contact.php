<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

$conn = new mysqli(
    "localhost",
    "database_user",
    "database_password",
    "database_name"
);

if ($conn->connect_error) {
    die(json_encode([
        "success" => false
    ]));
}

$data = json_decode(file_get_contents("php://input"), true);

$name = $conn->real_escape_string($data["name"]);
$email = $conn->real_escape_string($data["email"]);
$company = $conn->real_escape_string($data["company"]);
$budget = $conn->real_escape_string($data["budget"]);
$message = $conn->real_escape_string($data["message"]);

$sql = "
INSERT INTO contact_messages
(name,email,company,budget,message)
VALUES
('$name','$email','$company','$budget','$message')
";

$conn->query($sql);

$to = "info@sipmedia.com.au";
$subject = "New Contact Form Submission";

$body = "
Name: $name

Email: $email

Company: $company

Budget: $budget

Message:

$message
";

mail($to, $subject, $body);

echo json_encode([
    "success" => true
]);

$conn->close();