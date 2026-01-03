<?php
$host = "localhost";
$Db = "react_db";
$username= "root";
$pass = "";
$conn = new mysqli($host , $username,$pass,$Db);

if($conn->connect_error){
    die("connection failed". $conn->connect_error);
}


?>