const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


/* ---------- theme ---------- */

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "🌞";
  } else {
    document.body.classList.remove("dark");
    themeBtn.textContent = "🌙";
  }
}

themeBtn.addEventListener("click", () => {

  const isDark = document.body.classList.toggle("dark");
  const theme = isDark ? "dark" : "light";

  localStorage.setItem("theme", theme);
  applyTheme(theme);
});

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);


/* ---------- wave transition on menu click ---------- */

document.querySelectorAll('.nav-links a').forEach(link => {

  link.addEventListener('click', function(e){

    const id = this.getAttribute('href');

    if(!id.startsWith('#')) return;

    e.preventDefault();

    const target = document.querySelector(id);
    if(!target) return;

    target.scrollIntoView({
      behavior: "smooth"
    });

    target.classList.remove('wave');
    void target.offsetWidth;
    target.classList.add('wave');

    // close mobile menu
    navLinks.classList.remove("show");
  });

});

emailjs.init("ruiEA6UqC3ieCZrdV");

let userName = document.querySelector('.user');
let userEmail = document.querySelector('.mail');
let data = document.querySelector('.msg');
let send = document.querySelector('.send');

function sendEmail() {

  if (!userName.value || !userEmail.value || !data.value) {
    alert("Please fill all fields");
    return;
  }

  emailjs.send("service_kxnthbm", "template_n2k4thx", {
    from_name: userName.value,
    from_email: userEmail.value,
    message: data.value,
    to_name: userName.value,
    to_email: userEmail.value
  })
  .then(function () {
    alert("Email Sent Successfully!");
  })
  .catch(function (error) {
    console.log("FULL ERROR:", error);
    alert("Failed to send email");
  });
}

send.addEventListener('click', (e) => {
  e.preventDefault();
  sendEmail();
});