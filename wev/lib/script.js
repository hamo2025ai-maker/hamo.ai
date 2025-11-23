// Translations
const translations = {
  en: {
    tagline: "Next-Gen Cyber Intelligence",
    title1: "We Protect.",
    title2: "We Automate.",
    subtitle: "Securing your digital infrastructure with AI-driven precision.",
    btnOrder: "ORDER PROJECT NOW",
    cyberTitle: "Cyber Security",
    cyberDesc: "Advanced threat detection and prevention systems.",
    aiTitle: "AI Automation",
    aiDesc: "Automating workflows with intelligent agents.",
    langBtn: "ARABIC",
  },
  ar: {
    tagline: "الجيل القادم من الأمن السيبراني",
    title1: "نحمي. نبني.",
    title2: "نبتكر المستقبل.",
    subtitle: "تأمين بنيتك التحتية الرقمية بدقة مدعومة بالذكاء الاصطناعي.",
    btnOrder: "اطلب مشروعك الآن",
    cyberTitle: "الأمن السيبراني",
    cyberDesc: "أنظمة متقدمة للكشف عن التهديدات والوقاية منها.",
    aiTitle: "أتمتة الذكاء الاصطناعي",
    aiDesc: "أتمتة سير العمل باستخدام وكلاء أذكياء.",
    langBtn: "ENGLISH",
  },
}

let currentLang = "en"

// --- Auth & Data Logic ---

// Login Handling
const loginForm = document.getElementById("loginForm")
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    // Admin Login Check
    if (email === "admin@hamo.ai" && password === "admin123") {
      const adminUser = { name: "Hala Moatsm", email: email, role: "admin" }
      localStorage.setItem("currentUser", JSON.stringify(adminUser))
      window.location.href = "admin-dashboard.html"
      return
    }

    // Regular User Login (Demo: Accept any other credentials)
    if (email && password) {
      const user = { name: email.split("@")[0], email: email, role: "user", id: Date.now() }
      localStorage.setItem("currentUser", JSON.stringify(user))
      window.location.href = "dashboard.html"
    } else {
      alert("Please enter email and password")
    }
  })
}

// Admin Login Page Handling
const adminLoginForm = document.getElementById("adminLoginForm")
if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    if (email === "admin@hamo.ai" && password === "admin123") {
      const adminUser = { name: "Hala Moatsm", email: email, role: "admin" }
      localStorage.setItem("currentUser", JSON.stringify(adminUser))
      window.location.href = "admin-dashboard.html"
    } else {
      alert("Invalid Admin Credentials")
    }
  })
}

// --- General Site Logic ---

// Language Toggle
const langToggleBtn = document.getElementById("langToggle")
if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    currentLang = currentLang === "en" ? "ar" : "en"
    updateLanguage()
  })
}

function updateLanguage() {
  if (!translations[currentLang]) return

  const t = translations[currentLang]
  const isRTL = currentLang === "ar"

  // Update Text Elements safely
  setText("hero-tagline", t.tagline)
  setText("hero-title-1", t.title1)
  setText("hero-title-2", t.title2)
  setText("hero-subtitle", t.subtitle)
  setText("btn-order", t.btnOrder)
  setText("service-cyber-title", t.cyberTitle)
  setText("service-cyber-desc", t.cyberDesc)
  setText("service-ai-title", t.aiTitle)
  setText("service-ai-desc", t.aiDesc)
  setText("langToggle", t.langBtn)

  // Direction
  document.documentElement.dir = isRTL ? "rtl" : "ltr"
  if (isRTL) {
    document.body.classList.add("font-cairo")
    document.body.classList.remove("font-sans")
  } else {
    document.body.classList.remove("font-cairo")
    document.body.classList.add("font-sans")
  }
}

function setText(id, text) {
  const el = document.getElementById(id)
  if (el) el.textContent = text
}

// Check Auth on Dashboard Pages
if (window.location.pathname.includes("dashboard.html")) {
  const user = JSON.parse(localStorage.getItem("currentUser"))
  if (!user) window.location.href = "login.html"

  // Display User Name
  const nameEl = document.getElementById("userName")
  if (nameEl && user) nameEl.textContent = user.name

  // Logout
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem("currentUser")
    window.location.href = "index.html"
  })
}

if (window.location.pathname.includes("admin-dashboard.html")) {
  const user = JSON.parse(localStorage.getItem("currentUser"))
  if (!user || user.role !== "admin") window.location.href = "admin-login.html"

  // Logout
  document.getElementById("logoutBtn")?.addEventListener("click", () => {
    localStorage.removeItem("currentUser")
    window.location.href = "index.html"
  })
}
