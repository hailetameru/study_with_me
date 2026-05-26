<?php
session_start();
include 'db.php';

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit();
}

$user_id = $_SESSION['user_id'];
$sql     = "SELECT id, name, email, gender, profile_pic FROM users WHERE id = '$user_id'";
$result  = mysqli_query($conn, $sql);

if ($row = mysqli_fetch_assoc($result)) {
    echo json_encode(["success" => true, "user" => $row]);
} else {
    echo json_encode(["error" => "User not found"]);
}

mysqli_close($conn);
?>
