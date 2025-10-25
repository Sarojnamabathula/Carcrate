document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    email: e.target.email.value,
    password: e.target.password.value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("token", data.token);
      document.getElementById("loginMessage").innerText = "Login successful!";
      // redirect to dashboard
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("loginMessage").innerText = data.message || "Login failed!";
    }
  } catch (err) {
    console.error(err);
    document.getElementById("loginMessage").innerText = "Error logging in!";
  }
});
