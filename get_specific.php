<?php
include("./config/Connection.php");

// Set Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET"); 
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Validate and sanitize the ID
if (isset($_GET['id']) && !empty($_GET['id'])) {
    $id = intval(trim($_GET['id'])); 

    $sql = "SELECT * FROM users WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $id);

    if ($stmt->execute()) {
        $result = $stmt->get_result();
        if ($result->num_rows > 0) {
            $user = $result->fetch_assoc();
            echo json_encode(["status" => "success", "data" => $user]);
        } else {
            echo json_encode(["status" => "error", "message" => "No user found"]);
        }
    } else {
        echo json_encode(["status" => "error", "message" => "Query execution failed"]);
    }

    $stmt->close();
} else {
    echo json_encode(["status" => "error", "message" => "ID is required"]);
}

$conn->close();
?>
