document.getElementById("signupForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    firstName: e.target.firstName.value,
    lastName: e.target.lastName.value,
    email: e.target.email.value,
    password: e.target.password.value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    document.getElementById("signupMessage").innerText = data.message || "Account created!";
  } catch (err) {
    console.error(err);
    document.getElementById("signupMessage").innerText = "Error signing up!";
  }
});
