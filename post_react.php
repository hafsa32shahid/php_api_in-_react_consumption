<?php
include("./config/Connection.php");

// Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Get raw POST data
$data = json_decode(file_get_contents("php://input"), true);

// Validate input
if (
    isset($data["name"]) && !empty(trim($data["name"])) &&
    isset($data["email"]) && !empty(trim($data["email"])) &&
    isset($data["password"]) && !empty(trim($data["password"]))
) {
    // Sanitize input
    $name = htmlspecialchars(trim($data["name"]));
    $email = htmlspecialchars(trim($data["email"]));
    $pass = htmlspecialchars(trim($data["password"]));

    // Prepare query
    $query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    $stmt = $conn->prepare($query);

    if ($stmt === false) {
        echo json_encode(["status" => "error", "message" => "Failed to prepare statement"]);
        exit;
    }

    $stmt->bind_param("sss", $name, $email, $pass);

    // Execute and return result
    if ($stmt->execute()) {
        echo json_encode(["status" => "success", "message" => "Successfully inserted"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Insert failed: " . $stmt->error]);
    }

    $stmt->close();
} else {
    echo json_encode(["status" => "error", "message" => "All fields are required"]);
}

$conn->close();
?>
