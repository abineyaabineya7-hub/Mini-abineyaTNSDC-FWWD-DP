// Handle the contact form

function handleContact(event) {

  event.preventDefault();

  const name = document.getElementById('name').value.trim();

  const email = document.getElementById('email').value.trim();

  const message = document.getElementById('message').value.trim();

  const status = document.getElementById('status');

  if (!name || !email || !message) {

    status.textContent = "⚠️ Please fill in all fields.";

    status.style.color = "red";

    return;

  }

  status.textContent = "📨 Sending...";

  status.style.color = "gray";

  setTimeout(() => {

    status.textContent = `✅ Thank you, ${name}! Your message has been sent (demo).`;

    status.style.color = "green";

    document.getElementById('contactForm').reset();

  }, 1000);

}