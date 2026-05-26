<?php
// Database connection
$host = "localhost";
$dbname = "studywithme";
$username = "root";
$password = ""; // XAMPP default is empty

$conn = mysqli_connect($host, $username, $password, $dbname);

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>
