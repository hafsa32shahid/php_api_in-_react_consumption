<?php
include("./config/Connection.php");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");


$query = "SELECT * FROM users";

$result = $conn->query($query);

if($result && $result->num_rows>0){
    $users = $result->fetch_all(MYSQLI_ASSOC);
    echo json_encode(["status"=>"success","data"=>$users]);  
}else{
     echo json_encode(["status"=>"error","message" => "No records found or query failed"]);
}

?>