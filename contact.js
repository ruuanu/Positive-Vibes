document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const messageBox = document.getElementById("formMessage");
  messageBox.style.color = "#6c63ff";
  messageBox.textContent = "Sending...";

  setTimeout(() => {
    messageBox.style.color = "green";
    messageBox.textContent = "Message sent successfully! We'll get back to you soon.";

    this.reset();
  }, 1500);
});
