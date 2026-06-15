# 🚀 TaskFlow

TaskFlow es una aplicación Full Stack de gestión de tareas desarrollada como proyecto de portfolio.

Permite a los usuarios registrarse, iniciar sesión y gestionar sus propias tareas mediante autenticación JWT y una base de datos MySQL.

## ✨ Características

- Registro de usuarios
- Inicio de sesión seguro
- Autenticación mediante JWT
- Crear tareas
- Listar tareas
- Marcar tareas como completadas
- Eliminar tareas
- Persistencia de datos con MySQL

---

## 🛠 Tecnologías utilizadas

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla JS)

### Backend
- Node.js
- Express.js
- JWT (JSON Web Token)
- bcrypt

### Base de datos
- MySQL

---

## 📂 Estructura del proyecto

```bash
TaskFlow/
│
├── backend/
│   ├── middleware/
│   ├── routes/
│   ├── db.js
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── app.js
│   └── styles.css
│
└── README.md
```

---

## ⚙️ Instalación

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/taskflow.git
```

### 2. Acceder al proyecto

```bash
cd taskflow/backend
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` dentro de la carpeta backend:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=taskflow

JWT_SECRET=secretkey
```

### 5. Iniciar el servidor

```bash
node server.js
```

---

## 🗄 Base de datos

Crear la base de datos:

```sql
CREATE DATABASE taskflow;
```

### Tabla users

```sql
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
```

### Tabla tasks

```sql
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    completed BOOLEAN DEFAULT FALSE,
    user_id INT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
```

---

## 🔐 Autenticación

La aplicación utiliza JWT para proteger las rutas privadas.

Tras iniciar sesión se genera un token que se almacena en el navegador y se envía en las peticiones protegidas.


---

## 🎯 Objetivos del proyecto

Este proyecto fue desarrollado para practicar y demostrar conocimientos en:

- Desarrollo Full Stack
- APIs REST
- Gestión de usuarios
- Autenticación JWT
- Bases de datos relacionales
- Integración Frontend-Backend

---

## 👨‍💻 Autor

Desarrollado por Julio Gallego Pérez como proyecto de portfolio para prácticas y oportunidades laborales en desarrollo web.
