<?php
session_start();
include 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $email    = trim($_POST['email']);
    $password = trim($_POST['password']);

    // --- Validation ---
    if (empty($email) || empty($password)) {
        echo "error:Please fill in all fields.";
        exit();
    }

    // --- Find user by email ---
    $sql    = "SELECT * FROM users WHERE email = '$email'";
    $result = mysqli_query($conn, $sql);

    if (mysqli_num_rows($result) == 1) {
        $user = mysqli_fetch_assoc($result);

        // --- Check password ---
        if (password_verify($password, $user['password'])) {
            $_SESSION['user_id']   = $user['id'];
            $_SESSION['user_name'] = $user['name'];
            echo "success";
        } else {
            echo "error:Wrong password.";
        }
    } else {
        echo "error:No account found with that email.";
    }
}
mysqli_close($conn);
?>
