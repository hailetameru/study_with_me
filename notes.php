<?php
session_start();
include 'db.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(["error" => "Not logged in"]);
    exit();
}

$user_id = $_SESSION['user_id'];
$action  = $_POST['action'] ?? '';

// ---- ADD NOTE ----
if ($action == "add_note") {
    $title   = trim($_POST['title']);
    $content = trim($_POST['content']);

    if (empty($title) || empty($content)) {
        echo json_encode(["error" => "Title and content are required."]);
        exit();
    }

    $sql = "INSERT INTO notes (user_id, title, content) VALUES ('$user_id', '$title', '$content')";
    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true, "id" => mysqli_insert_id($conn)]);
    } else {
        echo json_encode(["error" => "Could not save note."]);
    }
}

// ---- GET NOTES ----
elseif ($action == "get_notes") {
    $sql    = "SELECT * FROM notes WHERE user_id = '$user_id' ORDER BY created_at DESC";
    $result = mysqli_query($conn, $sql);
    $notes  = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $notes[] = $row;
    }
    echo json_encode(["success" => true, "notes" => $notes]);
}

// ---- DELETE NOTE ----
elseif ($action == "delete_note") {
    $id  = intval($_POST['id']);
    $sql = "DELETE FROM notes WHERE id = '$id' AND user_id = '$user_id'";
    if (mysqli_query($conn, $sql)) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["error" => "Could not delete."]);
    }
}

// ---- UPLOAD PDF ----
elseif ($action == "upload_pdf") {
    $file = $_FILES['pdf_file'];
    $ext  = strtolower(pathinfo($file['name'], PATHINFO_EXTENSION));

    if ($ext !== 'pdf') {
        echo json_encode(["error" => "Only PDF files allowed."]);
        exit();
    }

    $upload_dir = "../uploads/";
    if (!is_dir($upload_dir)) mkdir($upload_dir, 0755, true);

    $filename = "pdf_" . $user_id . "_" . time() . ".pdf";
    $filepath = $upload_dir . $filename;

    if (move_uploaded_file($file['tmp_name'], $filepath)) {
        $original = mysqli_real_escape_string($conn, $file['name']);
        $sql = "INSERT INTO pdfs (user_id, filename, original_name) VALUES ('$user_id', '$filename', '$original')";
        mysqli_query($conn, $sql);
        echo json_encode(["success" => true, "filename" => $filename, "original" => $file['name']]);
    } else {
        echo json_encode(["error" => "Upload failed."]);
    }
}

// ---- GET PDFS ----
elseif ($action == "get_pdfs") {
    $sql    = "SELECT * FROM pdfs WHERE user_id = '$user_id' ORDER BY uploaded_at DESC";
    $result = mysqli_query($conn, $sql);
    $pdfs   = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $pdfs[] = $row;
    }
    echo json_encode(["success" => true, "pdfs" => $pdfs]);
}

// ---- DELETE PDF ----
elseif ($action == "delete_pdf") {
    $id     = intval($_POST['id']);
    $result = mysqli_query($conn, "SELECT filename FROM pdfs WHERE id='$id' AND user_id='$user_id'");
    $row    = mysqli_fetch_assoc($result);

    if ($row) {
        @unlink("../uploads/" . $row['filename']);
        mysqli_query($conn, "DELETE FROM pdfs WHERE id='$id'");
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["error" => "File not found."]);
    }
}

mysqli_close($conn);
?>
