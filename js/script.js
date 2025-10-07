function validateForm(event) {
  event.preventDefault(); // prevent form submission for demo
  
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  const messageText = document.getElementById('messageText').value.trim();
  const message = document.getElementById('message');

  if (!name || !phone || !email || !messageText) {
    message.textContent = "Please fill out all fields.";
    message.className = "error";
    return false;
  }

  // Basic phone validation (10-15 digits including optional +)
  const phoneRegex = /^\+?\d{10,15}$/;
  if (!phoneRegex.test(phone)) {
    message.textContent = "Please enter a valid phone number.";
    message.className = "error";
    return false;
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    message.textContent = "Please enter a valid email address.";
    message.className = "error";
    return false;
  }

  message.textContent = "Form submitted successfully!";
  message.className = "success";

  // Clear the form after success
  document.getElementById('contactForm').reset();

  // Clear message after 3 seconds
  setTimeout(() => {
    message.textContent = "";
  }, 3000);

  return true;
}
