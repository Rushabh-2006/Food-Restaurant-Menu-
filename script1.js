/* --------------------------------------------------
   The Regal Flame Admin Panel - Final Interactive JS
   Works across all 5 pages individually (Dashboard, Orders, Menu, Reports, Settings)
-------------------------------------------------- */

document.addEventListener("DOMContentLoaded", function () {
  console.log("✅ Script loaded and running");

  // -------------------------
  // ACTIVE LINK HIGHLIGHTING
  // -------------------------
  const currentPage = window.location.pathname.split("/").pop();
  const sidebarLinks = document.querySelectorAll(".sidebar-nav a");
  sidebarLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href && href === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // -------------------------
  // SIDEBAR NAVIGATION
  // -------------------------
  sidebarLinks.forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      e.preventDefault();
      window.location.href = href; // reloads correct page
    });
  });

  // -------------------------
  // REFRESH BUTTON
  // -------------------------
  const refreshBtn = document.getElementById("refreshBtn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      window.location.reload();
    });
  }

  // -------------------------
  // LOGOUT BUTTON
  // -------------------------
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      if (confirm("Are you sure you want to logout?")) {
        alert("Logged out successfully!");
        window.location.href = "login.html";
      }
    });
  }

  // -------------------------
  // PAGE-SPECIFIC LOGIC
  // -------------------------
  switch (currentPage) {
    // 📊 DASHBOARD PAGE
    case "index.html":
    case "dashboard.html":
      fadeCards(".stat-card, .card-block, .dish-card");
      break;

    // 📅 ORDER PAGE
    case "order.html":
      initOrdersPage();
      break;

    // 🍽️ MENU PAGE
    case "menu.html":
      initMenuPage();
      break;

    // 💬 REPORT PAGE
    case "report.html":
      initReportsPage();
      break;

    // ⚙️ SETTINGS PAGE
    case "settings.html":
      initSettingsPage();
      break;

    default:
      console.log("ℹ️ No specific JS for this page");
  }
});

/* --------------------------------------------------
   🔹 Helper Functions
-------------------------------------------------- */

function fadeCards(selector) {
  const cards = document.querySelectorAll(selector);
  cards.forEach((card, i) => {
    card.style.opacity = "0";
    setTimeout(() => {
      card.style.transition = "opacity 0.8s ease";
      card.style.opacity = "1";
    }, i * 120);
  });
}

/* --------------------------------------------------
   🧾 Orders Page Logic
-------------------------------------------------- */
function initOrdersPage() {
  console.log("📅 Orders Page Loaded");

  const filterBtns = document.querySelectorAll(".filter-btn");
  const rows = document.querySelectorAll(".order-row");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const status = btn.dataset.status;

      rows.forEach(row => {
        row.style.display =
          status === "all" || row.dataset.status === status ? "grid" : "none";
      });
    });
  });

  const searchBox = document.getElementById("searchBox");
  if (searchBox) {
    searchBox.addEventListener("input", () => {
      const filter = searchBox.value.toLowerCase();
      rows.forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(filter)
          ? "grid"
          : "none";
      });
    });
  }

  document.querySelectorAll(".actions button").forEach(btn => {
    btn.addEventListener("click", () => {
      alert(`${btn.textContent.trim()} clicked!`);
    });
  });

  fadeCards(".order-row");
}

/* --------------------------------------------------
   🍽️ Menu Page Logic
-------------------------------------------------- */
function initMenuPage() {
  console.log("🍽️ Menu Page Loaded");

  const addBtn = document.querySelector(".add-btn");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      alert("Add New Item feature coming soon!");
    });
  }

  const searchMenu = document.getElementById("searchMenu");
  if (searchMenu) {
    searchMenu.addEventListener("input", () => {
      const filter = searchMenu.value.toLowerCase();
      document.querySelectorAll("#menuTable tr").forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(filter) ? "" : "none";
      });
    });
  }

  fadeCards(".recent-table tr");
}

/* --------------------------------------------------
   📊 Reports Page Logic
-------------------------------------------------- */
function initReportsPage() {
  console.log("📊 Report Page Loaded");

  if (document.getElementById("revenueChart")) {
    const ctx = document.getElementById("revenueChart");
    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [{
          label: "Revenue (₹)",
          data: [9000, 12500, 10000, 14000, 13000, 17000, 16000],
          borderColor: "#ff4500",
          borderWidth: 3,
          pointBackgroundColor: "#ff4500",
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: false } }
      }
    });
  }

  document.querySelectorAll(".action-box").forEach(box => {
    box.addEventListener("click", () => {
      alert(`${box.textContent.trim()} initiated!`);
    });
  });

  fadeCards(".report-box, .action-box");
}

/* --------------------------------------------------
   ⚙️ Settings Page Logic
-------------------------------------------------- */
function initSettingsPage() {
  console.log("⚙️ Settings Page Loaded");

  const form = document.getElementById("settingsForm");
  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      alert("✅ Settings saved successfully!");
    });
  }

  fadeCards(".settings-menu li, .general-settings");
}
