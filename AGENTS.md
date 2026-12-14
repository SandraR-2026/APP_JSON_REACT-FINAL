# AGENTS.md

## Reglas del agente
- Haz solo lo que se pide. Nada extra.
- No toques archivos que no estén relacionados con la tarea.
- No instales dependencias sin permiso explícito.
- No leas archivos innecesarios; abre solo los que la tarea requiere.
- No revises el historial de git salvo que se pida.
- Respuestas cortas, sin explicaciones largas.
- Al terminar cada tarea, entrega un resumen de 5 líneas de lo que hiciste.

## Proyecto
App web que consume la API pública JSONPlaceholder (https://jsonplaceholder.typicode.com).
Vistas: Inicio, Usuarios, Publicaciones, Detalle por usuario.

## Stack y restricciones
- React + Vite, JavaScript (sin TypeScript).
- React Router para la navegación.
- `fetch` para las peticiones (no axios salvo que se autorice).
- Estado con `useState` y `useEffect` (sin Redux ni librerías de estado).
- CSS simple (sin frameworks de UI salvo que se autorice).
- Componentes funcionales únicamente.
- JSONPlaceholder no persiste cambios: actualiza el estado local tras POST, PUT y DELETE.

## Funcionalidad requerida
- Usuarios: GET /users; mostrar nombre, correo y empresa; botón hacia sus publicaciones.
- Publicaciones: GET /posts; crear, editar y eliminar.
- Detalle por usuario: publicaciones filtradas por userId.
- Formularios: no permiten campos vacíos; validar antes de enviar.
- Mensajes claros al crear, editar, eliminar y cuando no haya datos.

## Estructura de carpetas
```
src/
  pages/        Vistas: Home, Users, Posts, UserDetail
  components/   Componentes reutilizables: PostForm, PostCard, Message, Navbar
  services/     Llamadas a la API (api.js)
  styles/       Archivos CSS
  App.jsx       Rutas
  main.jsx      Punto de entrada
```

## Convenciones
- Componentes en PascalCase; funciones y variables en camelCase.
- La lógica de fetch vive en `services/`, no dentro de las páginas.
- Textos de la interfaz en español.
