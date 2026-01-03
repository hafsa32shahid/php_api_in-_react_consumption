<?php
include("./config/Connection.php");

// Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"), true);
if(isset($_GET['id']) && !empty($_GET['id'])){
    $id = intval(trim($_GET['id']));
}else{
    echo json_encode(["status" => "error", "message" => "ID is required"]);
    exit;
}
if(
    isset($data["edit_name"]) && !empty(trim($data["edit_name"])) &&
    isset($data["edit_email"]) && !empty(trim($data["edit_email"])) &&
    isset($data["edit_password"]) && !empty(trim($data["edit_password"]))
){
    $name = htmlspecialchars(trim($data["edit_name"]));
    $email = htmlspecialchars(trim($data["edit_email"]));
    $password = htmlspecialchars(trim($data["edit_password"]));

    $sql = "UPDATE users SET name = ?, email = ?, password = ? WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssi", $name, $email, $password, $id);
    
    if($stmt->execute()){
        echo json_encode(["status" => "success", "message" => "Successfully updated"]);
    }else{
        echo json_encode(["status" => "error", "message" => "Failed to update"]);
    }
    $stmt->close();
}else{
    echo json_encode(["status" => "error", "message" => "Invalid data"]);
}

?>