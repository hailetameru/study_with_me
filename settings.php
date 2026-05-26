<?php
session_start();
include 'db.php';

if (!isset($_SESSION['user_id'])) {
    echo "error:Not logged in.";
    exit();
}

$user_id = $_SESSION['user_id'];

if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $action = $_POST['action'];

    // ---- UPDATE NAME ----
    if ($action == "update_name") {
        $name = trim($_POST['name']);

        if (empty($name)) {
            echo "error:Name cannot be empty.";
            exit();
        }

        $sql = "UPDATE users SET name = '$name' WHERE id = '$user_id'";
        if (mysqli_query($conn, $sql)) {
            $_SESSION['user_name'] = $name;
            echo "success";
        } else {
            echo "error:Could not update name.";
        }
    }

    // ---- UPDATE PASSWORD ----
    elseif ($action == "update_password") {
        $p1 = trim($_POST['password1']);
        $p2 = trim($_POST['password2']);

        if (empty($p1) || empty($p2)) {
            echo "error:Please fill both password fields.";
            exit();
        }

        if ($p1 !== $p2) {
            echo "error:Passwords do not match.";
            exit();
        }

        if (strlen($p1) < 6) {
            echo "error:Password must be at least 6 characters.";
            exit();
        }

        $hashed = password_hash($p1, PASSWORD_DEFAULT);
        $sql    = "UPDATE users SET password = '$hashed' WHERE id = '$user_id'";

        if (mysqli_query($conn, $sql)) {
            echo "success";
        } else {
            echo "error:Could not update password.";
        }
    }

    // ---- UPDATE GENDER ----
    elseif ($action == "update_gender") {
        $gender = trim($_POST['gender']);
        $sql    = "UPDATE users SET gender = '$gender' WHERE id = '$user_id'";

        if (mysqli_query($conn, $sql)) {
            echo "success";
        } else {
            echo "error:Could not update gender.";
        }
    }

    // ---- UPLOAD PROFILE PICTURE ----
    elseif ($action == "upload_pic") {
        $allowed   = ['jpg', 'jpeg', 'png', 'gif'];
        $file      = $_FILES['profile_pic'];
        $ext       = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

        if (!in_array($ext, $allowed)) {
            echo "error:Only JPG, PNG, GIF allowed.";
            exit();
        }

        $upload_dir = "../uploads/";
        if (!is_dir($upload_dir)) mkdir($upload_dir, 0755, true);

        $filename = "user_" . $user_id . "_" . time() . "." . $ext;
        $filepath = $upload_dir . $filename;

        if (move_uploaded_file($file['tmp_name'], $filepath)) {
            $sql = "UPDATE users SET profile_pic = '$filename' WHERE id = '$user_id'";
            mysqli_query($conn, $sql);
            echo "success:" . $filename;
        } else {
            echo "error:Upload failed.";
        }
    }
}

mysqli_close($conn);
?>
