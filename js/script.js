// Dashboard Sidebar Toggle (for mobile)
document.addEventListener("DOMContentLoaded", function () {
  const sidebar = document.getElementById("sidebar");
  if (sidebar) {
    // Add toggle functionality for mobile
    const toggleBtn = document.createElement("button");
    toggleBtn.className = "btn btn-outline-light d-md-none position-fixed";
    toggleBtn.style.top = "10px";
    toggleBtn.style.left = "10px";
    toggleBtn.style.zIndex = "1001";
    toggleBtn.innerHTML = '<i class="fas fa-bars"></i>';
    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener("click", function () {
      sidebar.classList.toggle("show");
    });
  }

  // Equipment card animations
  const equipmentCards = document.querySelectorAll(".equipment-card");
  equipmentCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Stats cards hover effect
  const statsCards = document.querySelectorAll(".stats-card");
  statsCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Sidebar navigation smooth scrolling
  const sidebarLinks = document.querySelectorAll(
    '#sidebar .nav-link[href^="#"]',
  );
  sidebarLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Notification bell animation
  const notificationBell = document.querySelector(".fa-bell");
  if (notificationBell) {
    // Simulate notification (you can replace with real logic)
    setTimeout(() => {
      notificationBell.style.animation = "bellShake 0.5s ease-in-out";
      notificationBell.style.color = "#dc3545";
    }, 2000);
  }

  // Add fade-in animation to cards
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "all 0.5s ease";
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 100);
  });

  // Form validation enhancement
  const forms = document.querySelectorAll("form");
  forms.forEach((form) => {
    form.addEventListener("submit", function (e) {
      const requiredFields = form.querySelectorAll("[required]");
      let isValid = true;

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          field.style.borderColor = "#dc3545";
          isValid = false;
        } else {
          field.style.borderColor = "#198754";
        }
      });

      if (!isValid) {
        e.preventDefault();
        alert("Please fill in all required fields.");
      }
    });
  });

  // Dynamic date validation for booking (moved inside booking logic)
  // This is now handled within the booking flow block below

  // Equipment filter functionality
  const searchInput = document.getElementById("searchInput");
  const categoryFilter = document.getElementById("categoryFilter");
  const equipmentContainer = document.getElementById("equipmentContainer");
  const equipmentItems = document.querySelectorAll(".equipment-item");

  if (searchInput && categoryFilter && equipmentContainer) {
    function filterEquipment() {
      const searchTerm = searchInput.value.toLowerCase();
      const selectedCategory = categoryFilter.value;

      equipmentItems.forEach((item) => {
        const title = item
          .querySelector(".card-title")
          .textContent.toLowerCase();
        const category = item.getAttribute("data-category");

        const matchesSearch = title.includes(searchTerm);
        const matchesCategory =
          selectedCategory === "" || category === selectedCategory;

        if (matchesSearch && matchesCategory) {
          item.style.display = "block";
          item.style.animation = "fadeIn 0.5s ease-in-out";
        } else {
          item.style.display = "none";
        }
      });
    }

    searchInput.addEventListener("input", filterEquipment);
    categoryFilter.addEventListener("change", filterEquipment);
  }

  // Add loading states for buttons
  const submitButtons = document.querySelectorAll(
    'button[type="submit"], .btn-success',
  );
  submitButtons.forEach((button) => {
    button.addEventListener("click", function () {
      if (this.form && this.form.checkValidity()) {
        const originalText = this.innerHTML;
        this.innerHTML =
          '<i class="fas fa-spinner fa-spin me-2"></i>Processing...';
        this.disabled = true;

        // Reset after 3 seconds (for demo purposes)
        setTimeout(() => {
          this.innerHTML = originalText;
          this.disabled = false;
        }, 3000);
      }
    });
  });

  // Booking flow logic (for booking.html)
  if (document.getElementById("step1Content")) {
    let currentStep = 1;
    let selectedEquipment = null;
    let equipmentPrices = {
      tractor: 500,
      harvester: 800,
      plough: 300,
      seeder: 400,
    };

    // Step navigation
    function showStep(step) {
      document
        .querySelectorAll(".booking-step")
        .forEach((s) => s.classList.add("d-none"));
      document.getElementById(`step${step}Content`).classList.remove("d-none");

      document
        .querySelectorAll(".step")
        .forEach((s) => s.classList.remove("active"));
      for (let i = 1; i <= step; i++) {
        document.getElementById(`step${i}`).classList.add("active");
      }
      currentStep = step;
    }

    // Initialize first step
    showStep(1);

    // Equipment selection
    document.querySelectorAll(".equipment-option").forEach((option) => {
      option.addEventListener("click", function () {
        document
          .querySelectorAll(".equipment-option")
          .forEach((o) => o.classList.remove("selected"));
        this.classList.add("selected");
        selectedEquipment = this.dataset.equipment;
      });
    });

    // Navigation buttons
    document
      .getElementById("nextToStep2")
      ?.addEventListener("click", function () {
        if (selectedEquipment) {
          showStep(2);
        } else {
          alert("Please select an equipment first");
        }
      });

    document
      .getElementById("backToStep1")
      ?.addEventListener("click", () => showStep(1));
    document
      .getElementById("backToStep2")
      ?.addEventListener("click", () => showStep(2));
    document
      .getElementById("backToStep3")
      ?.addEventListener("click", () => showStep(3));

    // Location selection
    const stateSelect = document.getElementById("stateSelect");
    const districtSelect = document.getElementById("districtSelect");
    const villageSelect = document.getElementById("villageSelect");
    const locationMessage = document.getElementById("locationMessage");

    function checkLocationAvailability() {
      if (stateSelect?.value && districtSelect?.value && villageSelect?.value) {
        locationMessage?.classList.remove("d-none");
      } else {
        locationMessage?.classList.add("d-none");
      }
    }

    if (stateSelect)
      stateSelect.addEventListener("change", checkLocationAvailability);
    if (districtSelect)
      districtSelect.addEventListener("change", checkLocationAvailability);
    if (villageSelect)
      villageSelect.addEventListener("change", checkLocationAvailability);

    document
      .getElementById("nextToStep3")
      ?.addEventListener("click", function () {
        if (
          stateSelect?.value &&
          districtSelect?.value &&
          villageSelect?.value
        ) {
          showStep(3);
        } else {
          alert("Please select complete location");
        }
      });

    // Date and time selection
    const startDateInputBooking = document.getElementById("startDate");
    const endDateInputBooking = document.getElementById("endDate");
    const durationInput = document.getElementById("duration");
    const bookingSummary = document.getElementById("bookingSummary");
    const summaryText = document.getElementById("summaryText");

    // Set minimum dates
    if (startDateInputBooking) {
      const today = new Date().toISOString().split("T")[0];
      startDateInputBooking.min = today;
    }

    function calculateDuration() {
      if (startDateInputBooking?.value && endDateInputBooking?.value) {
        const start = new Date(startDateInputBooking.value);
        const end = new Date(endDateInputBooking.value);
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        if (durationInput) durationInput.value = diffDays;

        const price = equipmentPrices[selectedEquipment];
        const total = price * diffDays;
        if (summaryText)
          summaryText.innerHTML = `${diffDays} days × ₹${price}/day = ₹${total}`;
        if (bookingSummary) bookingSummary.classList.remove("d-none");
      }
    }

    if (startDateInputBooking)
      startDateInputBooking.addEventListener("change", function () {
        if (endDateInputBooking) {
          endDateInputBooking.min = this.value;
          if (
            endDateInputBooking.value &&
            endDateInputBooking.value < this.value
          ) {
            endDateInputBooking.value = this.value;
          }
        }
        calculateDuration();
      });

    if (endDateInputBooking)
      endDateInputBooking.addEventListener("change", calculateDuration);

    document
      .getElementById("nextToStep4")
      ?.addEventListener("click", function () {
        if (
          startDateInputBooking?.value &&
          endDateInputBooking?.value &&
          document.getElementById("timeSelect")?.value
        ) {
          // Populate confirmation details
          const equipmentNames = {
            tractor: "Mahindra Tractor",
            harvester: "Combine Harvester",
            plough: "Rotavator",
            seeder: "Seed Drill",
          };

          const confirmEquipment = document.getElementById("confirmEquipment");
          const confirmLocation = document.getElementById("confirmLocation");
          const confirmStartDate = document.getElementById("confirmStartDate");
          const confirmEndDate = document.getElementById("confirmEndDate");
          const confirmDuration = document.getElementById("confirmDuration");
          const confirmCost = document.getElementById("confirmCost");

          if (confirmEquipment)
            confirmEquipment.textContent = equipmentNames[selectedEquipment];
          if (confirmLocation)
            confirmLocation.textContent = `${villageSelect?.options[villageSelect.selectedIndex]?.text}, ${districtSelect?.options[districtSelect.selectedIndex]?.text}, ${stateSelect?.options[stateSelect.selectedIndex]?.text}`;
          if (confirmStartDate)
            confirmStartDate.textContent = startDateInputBooking.value;
          if (confirmEndDate)
            confirmEndDate.textContent = endDateInputBooking.value;
          if (confirmDuration)
            confirmDuration.textContent = `${durationInput?.value} days`;
          if (confirmCost)
            confirmCost.textContent = `₹${equipmentPrices[selectedEquipment] * parseInt(durationInput?.value || 1)}`;

          showStep(4);
        } else {
          alert("Please fill all date and time fields");
        }
      });

    // Confirm booking
    document
      .getElementById("confirmBookingBtn")
      ?.addEventListener("click", function () {
        const modal = new bootstrap.Modal(
          document.getElementById("successModal"),
        );
        modal.show();
      });
  }

  // Store ordering functionality
  document.querySelectorAll(".store-card .btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      const modal = new bootstrap.Modal(document.getElementById("orderModal"));
      modal.show();
    });
  });

  document
    .getElementById("confirmOrder")
    ?.addEventListener("click", function () {
      const product = document.getElementById("productSelect")?.value;
      const quantity = document.getElementById("quantity")?.value;
      const address = document.getElementById("address")?.value;

      if (product && quantity && address) {
        alert(
          "Order placed successfully! Our partner store will deliver your product soon.",
        );
        const modal = bootstrap.Modal.getInstance(
          document.getElementById("orderModal"),
        );
        modal.hide();
        document.getElementById("orderForm")?.reset();
      } else {
        alert("Please fill all fields");
      }
    });

  // Login flow with role selection
  if (document.getElementById("roleSelection")) {
    let selectedRole = null;

    // Role selection
    document.querySelectorAll(".select-role-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const card = this.closest(".role-card");
        selectedRole = card.dataset.role;

        // Update form appearance based on role
        updateLoginForm(selectedRole);

        // Show login form, hide role selection
        document.getElementById("roleSelection").classList.add("d-none");
        document.getElementById("loginFormSection").classList.remove("d-none");

        // Smooth scroll to form
        document.getElementById("loginFormSection").scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    });

    // Back to role selection
    document
      .querySelector(".back-to-roles")
      ?.addEventListener("click", function () {
        document.getElementById("loginFormSection").classList.add("d-none");
        document.getElementById("roleSelection").classList.remove("d-none");
        selectedRole = null;
      });

    function updateLoginForm(role) {
      const titleElement = document.getElementById("loginFormTitle");
      const iconElement = document.getElementById("loginIcon");
      const descElement = document.getElementById("loginDescription");
      const loginBtn = document.getElementById("loginBtn");

      if (role === "admin") {
        titleElement.textContent = "Administrator Login";
        iconElement.innerHTML =
          '<i class="fas fa-user-shield fa-4x text-primary"></i>';
        descElement.textContent =
          "Access administrative dashboard and platform management tools";
        loginBtn.className = "btn btn-primary btn-lg fw-bold";
      } else {
        titleElement.textContent = "User Login";
        iconElement.innerHTML =
          '<i class="fas fa-user fa-4x text-success"></i>';
        descElement.textContent =
          "Access your dashboard and manage your equipment bookings";
        loginBtn.className = "btn btn-success btn-lg fw-bold";
      }
    }

    // Login form submission
    document
      .getElementById("loginForm")
      ?.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email")?.value;
        const password = document.getElementById("password")?.value;

        if (email && password) {
          // Show loading state
          const loginBtn = document.getElementById("loginBtn");
          const originalText = loginBtn.innerHTML;
          loginBtn.innerHTML =
            '<i class="fas fa-spinner fa-spin me-2"></i>Logging in...';
          loginBtn.disabled = true;

          // Simulate login process
          setTimeout(() => {
            if (selectedRole === "admin") {
              showToast("Admin login successful!", "success");
              setTimeout(() => {
                window.location.href = "admin-dashboard.html";
              }, 1000);
            } else {
              showToast("Login successful! Welcome back!", "success");
              setTimeout(() => {
                window.location.href = "user-dashboard.html";
              }, 1000);
            }
          }, 1500);
        } else {
          showToast("Please enter valid credentials", "error");
        }
      });
  }

  // Registration form handling
  document
    .getElementById("registerForm")
    ?.addEventListener("submit", function (e) {
      e.preventDefault();
      alert("Registration successful! Please login to continue.");
      window.location.href = "login.html";
    });
});

// Bell shake animation
const style = document.createElement("style");
style.textContent = `
  @keyframes bellShake {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-10deg); }
    75% { transform: rotate(10deg); }
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// Utility functions
function showToast(message, type = "success") {
  // Create toast notification
  const toast = document.createElement("div");
  toast.className = `toast align-items-center text-white bg-${type} border-0`;
  toast.setAttribute("role", "alert");
  toast.innerHTML = `
    <div class="d-flex">
      <div class="toast-body">${message}</div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `;

  const container =
    document.querySelector(".toast-container") || createToastContainer();
  container.appendChild(toast);

  const bsToast = new bootstrap.Toast(toast);
  bsToast.show();

  toast.addEventListener("hidden.bs.toast", () => {
    toast.remove();
  });
}

function createToastContainer() {
  const container = document.createElement("div");
  container.className = "toast-container position-fixed top-0 end-0 p-3";
  container.style.zIndex = "1060";
  document.body.appendChild(container);
  return container;
}

// Export functions for global use
window.showToast = showToast;
