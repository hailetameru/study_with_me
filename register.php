<?php
session_start();
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $name     = trim($_POST['name']);
    $email    = trim($_POST['email']);
    $password = trim($_POST['password']);

    // --- Validation ---
    if (empty($name) || empty($email) || empty($password)) {
        echo "error:All fields are required.";
        exit();
    }

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo "error:Invalid email format.";
        exit();
    }

    if (strlen($password) < 6) {
        echo "error:Password must be at least 6 characters.";
        exit();
    }

    // --- Check if email already exists ---
    $check = mysqli_query($conn, "SELECT id FROM users WHERE email = '$email'");
    if (mysqli_num_rows($check) > 0) {
        echo "error:Email already registered.";
        exit();
    }

    // --- Hash password and insert ---
    $hashed = password_hash($password, PASSWORD_DEFAULT);
    $sql = "INSERT INTO users (name, email, password) VALUES ('$name', '$email', '$hashed')";

    if (mysqli_query($conn, $sql)) {
        $user_id = mysqli_insert_id($conn);
        $_SESSION['user_id'] = $user_id;
        $_SESSION['user_name'] = $name;
        echo "success";
    } else {
        echo "error:Registration failed. Try again.";
    }
}
mysqli_close($conn);
?>
