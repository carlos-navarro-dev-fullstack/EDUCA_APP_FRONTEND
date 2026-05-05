# Contributing to Educa App - Frontend

Gracias por tu interés en contribuir a **Educa App** 🚀  
Este proyecto es parte de una plataforma de cursos online con dashboard personalizado, progreso y recomendaciones.

---

## 🛠️ Setup del proyecto

```bash
git clone <repo-url>
cd educa-app-frontend
npm install
npm run dev
```

---

## 🔌 Backend requerido

Este frontend consume la API del backend. Asegúrate de tenerlo corriendo en:

http://localhost:8000/api/v1/

Sin el backend activo, funcionalidades como dashboard, cursos y progreso no funcionarán.

---

## 📂 Estructura del proyecto

```bash
src/
 ├── api/          # Configuración de Axios
 ├── components/   # Componentes reutilizables
 ├── pages/        # Vistas principales
 ├── auth/         # autenticacion
```

---

## 🧠 Buenas prácticas

- Mantener el código limpio y legible
- Usar componentes reutilizables
- Evitar lógica compleja en el render
- Manejar errores en llamadas API (try/catch)
- Usar nombres claros y consistentes

---

## 🎨 UI / UX

- Mantener consistencia visual
- Usar animaciones suaves
- Priorizar claridad antes que complejidad
- Evitar sobrecargar la interfaz

---

## 🔀 Flujo de contribución

```bash
git checkout -b feature/nueva-feature
git commit -m "feat: nueva funcionalidad"
git push origin feature/nueva-feature
```

Luego crear un Pull Request 🚀

---
## 💡 Ideas para contribuir

- Mejorar UI del dashboard
- Loading skeletons
- Manejo global de estado (Context / Zustand)
- Dark mode 🌙
- Paginación de cursos
- Manejo de errores en UI

---

## 🧑‍💻 Estándar de commits

- feat: nueva funcionalidad  
- fix: corrección de errores  
- refactor: mejora de código  
- docs: documentación  

Ejemplo:

```bash
git commit -m "feat: add dashboard progress bar"
```

---

## 🙌 Gracias

Gracias por contribuir a **Educa App**