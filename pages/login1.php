<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Login - AgriRent</title>

  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet"/>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"/>
</head>

<body class="bg-light">

<!-- Role Selection -->
<div class="container mt-5" id="roleSelection">
  <div class="row justify-content-center">
    <div class="col-md-5">
      <div class="card role-card text-center p-4" data-role="user">
        <h4>User</h4>
        <button class="btn btn-success select-role-btn">Continue as User</button>
      </div>
    </div>

    <div class="col-md-5">
      <div class="card role-card text-center p-4" data-role="admin">
        <h4>Admin</h4>
        <button class="btn btn-primary select-role-btn">Continue as Admin</button>
      </div>
    </div>
  </div>
</div>

<!-- Login Form -->
<div class="container mt-5 d-none" id="loginFormSection">
  <div class="row justify-content-center">
    <div class="col-md-6">
      <form action="login_process1.php" method="POST" id="loginForm">

        <h3 id="loginFormTitle"></h3>

        <input type="email" name="email" class="form-control mb-3" placeholder="Email" required>
        <input type="password" name="password" class="form-control mb-3" placeholder="Password" required>

        <!-- ✅ Hidden Role -->
        <input type="hidden" name="role" id="selectedRole">

        <button type="submit" class="btn btn-success w-100">Login</button>
      </form>
    </div>
  </div>
</div>

<script>
// Role select
document.querySelectorAll(".select-role-btn").forEach(button => {
  button.addEventListener("click", function () {

    const role = this.closest(".role-card").getAttribute("data-role");

    document.getElementById("selectedRole").value = role;

    document.getElementById("roleSelection").classList.add("d-none");
    document.getElementById("loginFormSection").classList.remove("d-none");

    document.getElementById("loginFormTitle").innerText =
      role === "admin" ? "Admin Login" : "User Login";
  });
});

// Prevent empty role
document.getElementById("loginForm").addEventListener("submit", function(e) {
  const role = document.getElementById("selectedRole").value;

  if (!role) {
    e.preventDefault();
    alert("Please select role first!");
  }
});
</script>

</body>
</html>