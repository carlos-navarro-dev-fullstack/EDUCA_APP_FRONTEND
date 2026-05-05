# Educa App - Frontend

## 📌 Descripción

**Educa App Frontend** es la interfaz web de la plataforma de cursos online. Permite a los usuarios explorar cursos, inscribirse, ver su progreso y continuar sus lecciones desde un dashboard interactivo.

---

## 🚀 Tecnologías

- React
- React Router
- Axios
- CSS (inline styles / custom UI)

---

## ⚙️ Funcionalidades

- 🔐 Autenticación de usuarios
- 📊 Dashboard personalizado
- 🎥 Continue Watching (reanudar lecciones)
- 📚 Visualización de cursos inscritos
- 🧠 Recomendación de cursos
- 📈 Progreso por curso
- 🖱️ Navegación dinámica entre cursos y lecciones

---

## 🧠 Estructura
src/
├── api/ # Configuración de Axios
├── components/ # Componentes reutilizables (Header, etc.)
├── pages/ # Vistas principales (Dashboard, Courses, etc.)
├── auth/ # Autenticacion


---

## 🔌 Conexión con Backend

Este frontend consume la API del backend en:

http://localhost:8000/api/v1/

---

## ▶️ Ejecutar el proyecto

```bash
npm install
npm run dev