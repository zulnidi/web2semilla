/*
No permitir campos vacíos
Validar formato del correo 
*/
const API_URL = "http://localhost:5000/api/auth";

// Login
document.getElementById("loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("logEmail").value.trin();
  const password = document.getElementById("logPassword").value.trin();

  if(!email || !password){
    document.getElementById("mensaje").innerHTML = "Completa todos los campos"
  }

  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (data.token) {
    localStorage.setItem("token", data.token);
    document.getElementById("mensaje").innerText = "✅ Bienvenido, login exitoso";
  } else {
    document.getElementById("mensaje").innerText = "❌ " + data.msg;
  }
});