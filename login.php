<?php
session_start();
include 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $username = $_POST['username'];
    $password = $_POST['password'];

    // Simple demo: Check against hardcoded user (replace with DB query)
    if ($username == 'admin' && password_verify($password, '$2y$10$examplehashedpassword')) {  // Hash for 'password'
        $_SESSION['user'] = $username;
        header('Location: ../index.html');
        exit;
    } else {
        echo "Invalid credentials!";
    }
}
$conn->close();
?>