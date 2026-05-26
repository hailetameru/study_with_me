<?php
session_start();
include 'db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit();
}

$user_id = $_SESSION['user_id'];
$action  = $_POST['action'] ?? $_GET['action'] ?? '';

// ---- GET ALL COURSES ----
if ($action == "get") {
    $sql    = "SELECT * FROM courses WHERE user_id = '$user_id' ORDER BY id ASC";
    $result = mysqli_query($conn, $sql);

    $courses = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $courses[] = $row;
    }
    echo json_encode(["success" => true, "courses" => $courses]);
}

// ---- ADD NEW COURSE ----
elseif ($action == "add") {
    $code = strtoupper(trim($_POST['code']));
    $name = strtoupper(trim($_POST['name']));

    if (empty($code) || empty($name)) {
        echo json_encode(["error" => "Code and name are required."]);
        exit();
    }

    $sql = "INSERT INTO courses (user_id, code, name) VALUES ('$user_id', '$code', '$name')";
    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true, "id" => mysqli_insert_id($conn)]);
    } else {
        echo json_encode(["error" => "Could not add course."]);
    }
}

// ---- DELETE COURSE ----
elseif ($action == "delete") {
    $id  = intval($_POST['id']);
    $sql = "DELETE FROM courses WHERE id = '$id' AND user_id = '$user_id'";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["error" => "Could not delete."]);
    }
}

// ---- ADD EXAM SCHEDULE ----
elseif ($action == "add_exam") {
    $title = trim($_POST['title']);
    $date  = trim($_POST['date']);

    if (empty($title)) {
        echo json_encode(["error" => "Exam title is required."]);
        exit();
    }

    $sql = "INSERT INTO exams (user_id, title, exam_date) VALUES ('$user_id', '$title', '$date')";
    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true, "id" => mysqli_insert_id($conn)]);
    } else {
        echo json_encode(["error" => "Could not add exam."]);
    }
}

// ---- GET EXAMS ----
elseif ($action == "get_exams") {
    $sql    = "SELECT * FROM exams WHERE user_id = '$user_id' ORDER BY exam_date ASC";
    $result = mysqli_query($conn, $sql);

    $exams = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $exams[] = $row;
    }
    echo json_encode(["success" => true, "exams" => $exams]);
}

mysqli_close($conn);
?>
