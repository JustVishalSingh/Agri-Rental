<?php
session_start();

// DB connection
$conn = new mysqli("localhost", "root", "", "agriculturedb");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// Form check
if ($_SERVER["REQUEST_METHOD"] == "POST") {

    $email = trim($_POST['email']);
    $password = $_POST['password'];
    $role = $_POST['role'];

    // Fetch user
    $stmt = $conn->prepare("SELECT * FROM Users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows === 1) {

        $user = $result->fetch_assoc();

        // Verify password + role
        if (password_verify($password, $user['password_hash']) && $user['role'] === $role) {

            $_SESSION['user_id'] = $user['user_id'];
            $_SESSION['name']    = $user['first_name'];
            $_SESSION['role']    = $user['role'];

            // Redirect
            if ($user['role'] === "admin") {
                header("Location: admin-dashboard.html");
            } else {
                header("Location: user-dashboard.html");
            }
            exit();

        } else {
            echo "❌ Invalid email, password, or role!";
        }

    } else {
        echo "❌ Email not found!";
    }

    $stmt->close();
}

$conn->close();
?>