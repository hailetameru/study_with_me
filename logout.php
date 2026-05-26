<?php
session_start();
session_destroy();
header("Location: ../HTML/Welcome.html");
exit();
?>
