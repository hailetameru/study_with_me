<?php
session_start();
include 'db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit();
}

$user_id = $_SESSION['user_id'];
$action  = $_POST['action'] ?? $_GET['action'] ?? '';

// ---- GET ALL STUDY PARTNERS (other users) ----
if ($action == "get_partners") {
    $sql    = "SELECT id, name, subjects, available_days, location, looking_for 
               FROM study_partners 
               WHERE user_id != '$user_id'
               ORDER BY id ASC";
    $result = mysqli_query($conn, $sql);

    $partners = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $partners[] = $row;
    }
    echo json_encode(["success" => true, "partners" => $partners]);
}

// ---- ADD YOURSELF AS A STUDY PARTNER ----
elseif ($action == "add_partner") {
    $subjects      = trim($_POST['subjects']);
    $available_days = trim($_POST['available_days']);
    $location      = trim($_POST['location']);
    $looking_for   = trim($_POST['looking_for']);

    if (empty($subjects)) {
        echo json_encode(["error" => "Subjects are required."]);
        exit();
    }

    // Check if user already has a partner listing
    $check = mysqli_query($conn, "SELECT id FROM study_partners WHERE user_id = '$user_id'");
    if (mysqli_num_rows($check) > 0) {
        // Update existing
        $sql = "UPDATE study_partners SET subjects='$subjects', available_days='$available_days', 
                location='$location', looking_for='$looking_for' WHERE user_id='$user_id'";
    } else {
        // Insert new
        $sql = "INSERT INTO study_partners (user_id, subjects, available_days, location, looking_for) 
                VALUES ('$user_id', '$subjects', '$available_days', '$location', '$looking_for')";
    }

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["error" => "Could not save partner info."]);
    }
}

// ---- SEND CHAT MESSAGE ----
elseif ($action == "send_message") {
    $receiver_id = intval($_POST['receiver_id']);
    $message     = trim($_POST['message']);

    if (empty($message)) {
        echo json_encode(["error" => "Message cannot be empty."]);
        exit();
    }

    $sql = "INSERT INTO messages (sender_id, receiver_id, message) 
            VALUES ('$user_id', '$receiver_id', '$message')";

    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["error" => "Could not send message."]);
    }
}

// ---- GET CHAT MESSAGES ----
elseif ($action == "get_messages") {
    $receiver_id = intval($_POST['receiver_id']);

    $sql = "SELECT m.message, m.sent_at, u.name as sender_name
            FROM messages m
            JOIN users u ON m.sender_id = u.id
            WHERE (m.sender_id = '$user_id' AND m.receiver_id = '$receiver_id')
               OR (m.sender_id = '$receiver_id' AND m.receiver_id = '$user_id')
            ORDER BY m.sent_at ASC";

    $result   = mysqli_query($conn, $sql);
    $messages = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $messages[] = $row;
    }
    echo json_encode(["success" => true, "messages" => $messages]);
}

mysqli_close($conn);
?>
