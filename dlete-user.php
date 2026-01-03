<?php
include("./config/Connection.php");

// Headers
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if(isset($_GET['id']) && !empty($_GET['id'])){
    $id = intval(trim($_GET['id']));
}else{
    echo json_encode(["status" => "error", "message" => "ID is required"]);
    exit;
}
$sql = "DELETE FROM users WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);

if($stmt->execute()){
    echo json_encode(["status" => "success", "message" => "Successfully deleted"]);
}else{
    echo json_encode(["status" => "error", "message" => "Failed to delete"]);
}

?>