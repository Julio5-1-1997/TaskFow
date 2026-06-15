const API = "http://localhost:3000/api";

async function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({username, password})
    });

    const data = await res.json();

    if (data.token) {
        localStorage.setItem("token", data.token);
        window.location.href = "index.html";
    } else {
        alert("error login");
    }
}

async function register() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  console.log("Datos:", username, password); // 👈 después de declararlas

  const res = await fetch("http://localhost:3000/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password })
  });

  const data = await res.json();

  if (res.ok) {
    alert("Usuario creado correctamente");
    window.location.href = "login.html";
  } else {
    alert(data.error || "Error al registrar");
  }
}

const token = localStorage.getItem("token");

// Solo proteger index.html
if (window.location.pathname.includes("index.html")) {
  if (!token) {
    window.location.href = "login.html";
  }
}

async function loadTasks() {
    const res = await fetch("http://localhost:3000/api/tasks", {
        headers: {Authorization: token}
    });

    const tasks = await res.json();

    const list = document.getElementById("tasklist");
    list.innerHTML = "";

    tasks.forEach(task => {
        const li =document.createElement("li");
        li.innerHTML =`
        <span class="${task.completed ? "completed" : ""}">
        ${task.title}
        </span>
        <div>
          <button onclick="toogleTask(${task.id})"✔</button>
          <button onclick="deleteTask(${task.id})"🗑<//button>
        </div>
        `;
        list.appendChild(li);
    });
}

async function addTask() {
    const title = document.getElementById("newTask").value;
    const token = localStorage.getItem("token");

    await fetch("http://localhost:3000/api/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: token
        },
        body: JSON.stringify({title})
    });

    loadTasks();
}

function logout() {
    localStorage.removeItem("token");
    window.location.href = "login.html";
}

loadTasks();