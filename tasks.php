<?php
session_start();
include 'db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit();
}

$user_id = $_SESSION['user_id'];
$action  = $_POST['action'] ?? $_GET['action'] ?? '';

// ---- GET ALL TASKS ----
if ($action == "get") {
    $sql    = "SELECT * FROM tasks WHERE user_id = '$user_id' ORDER BY id ASC";
    $result = mysqli_query($conn, $sql);

    $tasks = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $tasks[] = $row;
    }
    echo json_encode(["success" => true, "tasks" => $tasks]);
}

// ---- ADD NEW TASK ----
elseif ($action == "add") {
    $task_name = trim($_POST['task_name']);

    if (empty($task_name)) {
        echo json_encode(["error" => "Task name is required."]);
        exit();
    }

    $sql = "INSERT INTO tasks (user_id, task_name, is_done) VALUES ('$user_id', '$task_name', 0)";
    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true, "id" => mysqli_insert_id($conn)]);
    } else {
        echo json_encode(["error" => "Could not add task."]);
    }
}

// ---- MARK TASK AS DONE / UNDONE ----
elseif ($action == "toggle") {
    $id      = intval($_POST['id']);
    $is_done = intval($_POST['is_done']); // 1 = done, 0 = not done

    $sql = "UPDATE tasks SET is_done = '$is_done' WHERE id = '$id' AND user_id = '$user_id'";
    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["error" => "Could not update task."]);
    }
}

// ---- DELETE TASK ----
elseif ($action == "delete") {
    $id  = intval($_POST['id']);
    $sql = "DELETE FROM tasks WHERE id = '$id' AND user_id = '$user_id'";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["error" => "Could not delete task."]);
    }
}

mysqli_close($conn);
?>
