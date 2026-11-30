// =====================================
// 1. تأثير كتابة الاسم
// =====================================

const text = "Nada\nBakheet";
let index = 0;

function typingEffect() {
  if (index < text.length) {
    const typingEl = document.getElementById("typing");
    typingEl.innerHTML += text[index] === "\n" ? "<br>" : text[index];
    index++;
    setTimeout(typingEffect, 150);
  }
}

typingEffect();

// =====================================
// 2. القائمة العلوية وزر العودة للأعلى والرابط النشط
// =====================================

const nav = document.querySelector("nav");
const topButton = document.getElementById("topBtn");
const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", function () {
  // تثبيت / تمييز القائمة عند النزول
  nav.classList.toggle("sticky", window.scrollY > 50);

  // إظهار أو إخفاء زر العودة للأعلى
  topButton.style.display = window.scrollY > 300 ? "flex" : "none";

  // تحديد القسم الحالي في القائمة
  let current = "";
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute("id");
    }
  });

  links.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
});

topButton.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// =====================================
// 3. الوضع الليلي (Dark Mode)
// =====================================

const darkButton = document.getElementById("darkMode");

function applyTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark", isDark);
  darkButton.innerHTML = isDark ? "☀️" : "🌙";
}

darkButton.onclick = function () {
  const newMode = document.body.classList.contains("dark") ? "light" : "dark";
  applyTheme(newMode);
  localStorage.setItem("mode", newMode);
};

window.addEventListener("load", function () {
  const savedMode = localStorage.getItem("mode") || "light";
  applyTheme(savedMode);
});

// =====================================
// 4. تأثيرات الأزرار والمهارات
// =====================================

document.querySelectorAll(".btn").forEach(function (button) {
  button.addEventListener("click", function () {
    button.style.transform = "scale(0.9)";
    setTimeout(function () {
      button.style.transform = "scale(1)";
    }, 150);
  });
});

document.querySelectorAll(".skills span").forEach(function (skill) {
  skill.addEventListener("mouseenter", function () {
    skill.style.transform = "translateY(-8px)";
  });
  skill.addEventListener("mouseleave", function () {
    skill.style.transform = "translateY(0)";
  });
});

// =====================================
// 5. فلترة المشاريع
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-item");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    projects.forEach(function (project) {
      const category = project.getAttribute("data-category");
      const show = filter === "all" || category === filter;
      project.style.display = show ? "flex" : "none";
    });
  });
});

// =====================================
// 6. إظهار الصناديق عند التمرير والتحقق من نموذج التواصل
// =====================================

$(document).ready(function () {
  // إخفاء الصناديق ثم إظهارها تدريجياً عند التمرير
  $(".box").hide();

  $(window).on("scroll", function () {
    $(".box").each(function () {
      const sectionTop = $(this).offset().top;
      const windowBottom = $(window).scrollTop() + $(window).height();

      if (windowBottom > sectionTop + 100) {
        $(this).fadeIn(900);
      }
    });
  });

  // دالة بسيطة لفحص الإيميل
  function hasAtAndDot(value) {
    return value.includes("@") && value.includes(".");
  }

  // فحص الحقول أثناء الكتابة
  $("#name").on("input", function () {
    $("#nameError").text($(this).val().trim() === "" ? "Please enter your name." : "");
  });

  $("#email").on("input", function () {
    const val = $(this).val().trim();
    if (val === "") {
      $("#emailError").text("Please enter your email.");
    } else if (!hasAtAndDot(val)) {
      $("#emailError").text("Email must include '@'");
    } else {
      $("#emailError").text("");
    }
  });

  $("#subject").on("input", function () {
    $("#subjectError").text($(this).val().trim() === "" ? "Please enter a subject." : "");
  });

  $("#message").on("input", function () {
    $("#messageError").text($(this).val().trim() === "" ? "Please write your message." : "");
  });

  // فحص النموذج عند الإرسال
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();

    const name = $("#name").val().trim();
    const email = $("#email").val().trim();
    const subject = $("#subject").val().trim();
    const message = $("#message").val().trim();

    // تحديث رسائل الخطأ على كل الحقول
    $("#name, #email, #subject, #message").trigger("input");

    if (!name || !email || !subject || !message) {
      $("#successMsg").text("");
      alert("🌸 Please fill in all required fields.");
      return;
    }

    if (!hasAtAndDot(email)) {
      $("#successMsg").text("");
      alert("⚠️ Please enter a valid email containing '@'");
      return;
    }

    $("#successMsg").text("✨ Message sent successfully!");
    alert("✨ Thank you for contacting me! Your message has been sent successfully.");
    this.reset();
    $("#nameError, #emailError, #subjectError, #messageError").text("");
  });
});