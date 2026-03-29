<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Database connection
$host = "localhost";
$user = "root";
$pass = "";
$db   = "agriculturedb";

$conn = new mysqli($host, $user, $pass, $db);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Check request method
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    // Get form data safely
    $first_name = trim($_POST['first_name']);
    $last_name  = trim($_POST['last_name']);
    $email      = trim($_POST['email']);
    $role       = trim($_POST['role']);
    $phone      = trim($_POST['phone_number']);
    $password   = $_POST['password'];
    $state      = trim($_POST['state']);
    $district   = trim($_POST['district']);
    $city       = trim($_POST['village_city']);
    $terms      = isset($_POST['agreed_to_terms']) ? 1 : 0;

    // 🔒 Basic validation
    if (empty($first_name) || empty($email) || empty($password)) {
        die("❌ Required fields missing.");
    }

    if ($terms != 1) {
        die("❌ You must agree to Terms & Conditions.");
    }

    // 🔐 Hash password
    $password_hash = password_hash($password, PASSWORD_DEFAULT);

    // 🔍 Check if email already exists
    $check = $conn->prepare("SELECT user_id FROM Users WHERE email = ?");
    $check->bind_param("s", $email);
    $check->execute();
    $check->store_result();

    if ($check->num_rows > 0) {
        die("❌ Email already registered. Please use another email.");
    }
    $check->close();

    // 📝 Insert user
    $stmt = $conn->prepare("INSERT INTO Users
    (first_name, last_name, email, role, phone_number, password_hash, state, district, village_city, agreed_to_terms)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");

    $stmt->bind_param(
        "sssssssssi",
        $first_name,
        $last_name,
        $email,
        $role,
        $phone,
        $password_hash,
        $state,
        $district,
        $city,
        $terms
    );

    if ($stmt->execute()) {

        // 🎯 Redirect based on role
        if ($role === "admin") {
            header("Location: admin-dashboard.html");
        } else {
            header("Location: user-dashboard.html");
        }
        exit();

    } else {
        die("❌ Database Error: " . $stmt->error);
    }

    $stmt->close();
}

$conn->close();
?>