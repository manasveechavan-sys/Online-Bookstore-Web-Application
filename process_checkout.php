<?php
session_start();
include 'db_connect.php';

if (!isset($_SESSION['user'])) {
    echo "Please log in to checkout.";
    exit;
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $address = $_POST['address'];
    $cart = json_decode($_POST['cart'], true);
    $total = $_POST['total'];

    $stmt = $conn->prepare("INSERT INTO orders (customer_name, email, address, cart_items, total) VALUES (?, ?, ?, ?, ?)");
    $cart_json = json_encode($cart);
    $stmt->bind_param("ssssd", $name, $email, $address, $cart_json, $total);
    if ($stmt->execute()) {
        unset($_SESSION['cart']);  // Clear cart
        echo "Order placed successfully! Order ID: " . $stmt->insert_id;
    } else {
        echo "Error placing order.";
    }
    $stmt->close();
}
$conn->close();
?>