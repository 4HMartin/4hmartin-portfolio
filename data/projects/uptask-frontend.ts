import type { Project } from "../types";

export const uptaskFrontend: Project = {
    slug: "uptask-frontend",
    category: "practice",
    name: {
        en: "UPTASK · REACT SPA",
        es: "UPTASK · REACT SPA",
    },
    developmentType: "frontend",
    shortDescription: {
        en: "UpTask is a project and task management app (think a lightweight Kanban board) built with the MERN stack. This repository contains the frontend (React SPA).",
        es: "UpTask es una aplicación de gestión de proyectos y tareas (algo así como un tablero Kanban ligero) desarrollada con el stack MERN. Este repositorio contiene la parte front-end (React SPA).",
    },
    publicUrl: "https://uptask.4hmartin.com/",
    // publicPageSpeedReport: "",
    // publicSitemap: "",
    // publicFigmaWireframe: "",
    publicRepo: "https://github.com/4HMartin/uptask_mern_frontend",
    mainGif: "/images/projects/uptask_frontend/main_gif_v1.gif",
    mainGifSection: "Dashboard",
    overview: {
        en: [
            "UpTask is a project and task management app (think a lightweight Kanban board) built with the MERN stack.",
            "This repository contains the frontend (React SPA). It consumes the UpTask REST API (Node + Express + TypeScript + MongoDB/Mongoose), which lives in a separate backend repository.",
        ],
        es: [
            "UpTask es una aplicación de gestión de proyectos y tareas (algo así como un tablero Kanban ligero) desarrollada con el stack MERN.",
            "Este repositorio contiene la parte front-end (React SPA). Utiliza la API REST de UpTask (Node + Express + TypeScript + MongoDB/Mongoose), que se encuentra en un repositorio de back-end independiente.",
        ],
    },
    // Read/Add skill on 'messages/<lang>.json' files
    techStack: ["React", "Typescript", "React Router DOM", "TanStack Query", "Tailwind CSS", "RHF", "Zod", "Axios", "Headless UI", "DnD Kit"],
    keyFeaturesUser: [
        {
            key: {
                en: "Authentication",
                es: "Autenticación"
            },
            value: {
                en: [
                    "- Account registration with email confirmation via a 6-digit code.",
                    "- Request a new confirmation code.",
                    "- Login with JWT (sotred in localStorage and attached to every request by an Axios interceptor).",
                    "- Forgot password / reset password flow (validate code, then set a new password).",
                    "- Protected routes: unauthenticated users are redirected to the login page.",
                ],
                es: [
                    "- Registro de cuenta con confirmación por correo electrónico mediante un código de 6 dígitos.",
                    "- Solicitar un nuevo código de confirmación.",
                    "- Iniciar sesión con JWT (almacenado en localStorage y adjunto a cada solicitud mediante un interceptor de Axios).",
                    "- Proceso de 'Olvidé la contraseña' / 'Restablecer contraseña' (validar el código y, a continuación, establecer una nueva contraseña).",
                    "- Rutas protegidas: los usuarios no autenticados son redirigidos a la página de inicio de sesión.",
                ]
            },
        },
        {
            key: {
                en: "Projects",
                es: "Proyectos"
            },
            value: {
                en: [
                    "- Dashboard listing every project you manage or belong to, with a Manager / Team Member badge",
                    "- Create, edit and delete projects",
                    "- Deleting a project requires password confirmation"
                ],
                es: [
                    "- Panel de control en el que aparecen todos los proyectos que gestionas o a los que perteneces, con una insignia de 'Manager' o 'Miembro del equipo'",
                    "- Crear, editar y eliminar proyectos",
                    "- Para eliminar un proyecto es necesario confirmar la contraseña"
                ]
            },
        },
        {
            key: {
                en: "Tasks",
                es: "Tareas"
            },
            value: {
                en: [
                    "- Kanban-style board with five columns: pending, on hold, in progress, under review and completed",
                    "- Drag and drop tasks between columns (powered by dnd-kit) with an optimistic UI update",
                    "- Change the status from the task detail modal as well",
                    "- Create, view, edit and delete tasks through modals driven by the URL",
                    "- Task change log showing which user moved the task to which status"
                ],
                es: [
                    "- Tablero tipo Kanban con cinco columnas: pendiente, en espera, en curso, en revisión y completada",
                    "- Arrastrar y soltar tareas entre columnas (con tecnología dnd-kit) con una actualización optimista de la interfaz de usuario",
                    "- Cambiar el estado también desde la ventana modal de detalles de la tarea",
                    "- Crear, ver, editar y eliminar tareas a través de ventanas modales controladas por la URL",
                    "- Registro de cambios de las tareas que muestra qué usuario ha movido la tarea a qué estado"
                ]
            },
        },
        {
            key: {
                en: "Notes",
                es: "Notas"
            },
            value: {
                en: [
                    "- Add notes to any task",
                    "- Only the author of a note can delete it",
                ],
                es: [
                    "- Añadir notas a cualquier tarea",
                    "- Solo el autor de la nota puede eliminarla"
                ]
            },
        },
        {
            key: {
                en: "Team",
                es: "Equipo"
            },
            value: {
                en: [
                    "- Search users by email and add them to a project",
                    "- Remove members from a project",
                ],
                es: [
                    "- Buscar usuarios por email y agregarlos al proyecto",
                    "- Eliminar miembros de un proyecto"
                ]
            },
        },
        {
            key: {
                en: "Profile",
                es: "Perfil"
            },
            value: {
                en: [
                    "- Update name and email",
                    "- Change password",
                ],
                es: [
                    "- Actualizar nombre y correo",
                    "- Cambiar contraseña"
                ]
            },
        },
        {
            key: {
                en: "Emails",
                es: "Emails"
            },
            value: {
                en: ["Transactional emails through Nodemailer (account confirmation and password reset)."],
                es: ["Correos electrónicos transaccionales a través de Nodemailer (confirmación de cuenta y restablecimiento de contraseña)."]
            },
        },
    ],
    keyFeaturesAdmin: [
        {
            key: {
                en: "Project Structure",
                es: "Estructura del proyecto"
            },
            codeLang: "bash",
            code: `.
.
├── index.html
├── vite.config.ts            # Vite config + "@" alias → ./src
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
├── tsconfig.json             # Project references (app + node)
├── tsconfig.app.json
├── tsconfig.node.json
├── vercel.json               # SPA fallback for Vercel
└── src/
    ├── main.tsx              # Entry point, QueryClientProvider
    ├── router.tsx            # Route definitions
    ├── index.css             # Tailwind directives
    ├── api/                  # Axios calls grouped by domain
    │   ├── AuthAPI.ts
    │   ├── ProfileAPI.ts
    │   ├── ProjectAPI.ts
    │   ├── TaskAPI.ts
    │   ├── NoteAPI.ts
    │   └── TeamAPI.ts
    ├── components/
    │   ├── auth/             # New password form and token input
    │   ├── notes/            # AddNoteForm, NoteDetail, NotesPanel
    │   ├── profile/          # ProfileForm, Tabs
    │   ├── projects/         # ProjectForm, EditProjectForm, DeleteProjectModal
    │   ├── tasks/            # TaskList, TaskCard, DropTask, task modals and forms
    │   ├── team/             # AddMemberModal, AddMemberForm, SearchResult
    │   ├── ErrorMessage.tsx
    │   ├── Logo.tsx
    │   ├── NavMenu.tsx
    │   └── Spinner.tsx
    ├── hooks/
    │   └── useAuth.ts        # Authenticated user query
    ├── layouts/
    │   ├── AppLayout.tsx     # Private area (auth guard + header/footer)
    │   ├── AuthLayout.tsx    # Public auth pages
    │   └── ProfileLayout.tsx # Profile tabs
    ├── lib/
    │   └── axios.ts          # Axios instance + JWT request interceptor
    ├── locales/
    │   └── index.ts          # Task status labels
    ├── types/
    │   └── index.ts          # Zod schemas and inferred TypeScript types
    ├── utils/
    │   ├── policies.ts       # Permission helpers (e.g. isManager)
    │   └── utils.ts          # Date formatting
    └── views/
        ├── 404/
        ├── auth/
        ├── profile/
        ├── projects/
        └── DashboardView.tsx`
        },
        {
            key: {
                en: "Application routes",
                es: "Rutas de la aplicación",
            },
            value: {
                en: [
                    "Public (auth layout)",
                    "Path ------------------- | View",
                    "",
                    "/auth/login ------------ | Sign in",
                    "/auth/register --------- | Create an account",
                    "/auth/confirm-account -- | Confirm account with the 6-digit code",
                    "/auth/request-code ----- | Request a new confirmation code",
                    "/auth/forgot-password -- | Request a password-reset code",
                    "/auth/new-password ----- | Validate the code and set a new password",
                    "* ---------------------- | 404 – Page not found",
                    "",
                    "",
                    "Private (app layout, requires a valid JWT)",
                    "",
                    "/ -------------------------- | Dashboard - list of projects",
                    "/projects/create ----------- | Create a project",
                    "/projects/:projectId ------- | Project details and task board",
                    "/projects/:projectId/edit -- | Edit a project",
                    "/projects/:projectId/team -- | Manage the project team",
                    "/profile ------------------- | Edit profile",
                    "/profile/password ---------- | Change password",
                ],
                es: [
                    "Public (auth layout)",
                    "Ruta ------------------- | Vista",
                    "",
                    "/auth/login ------------ | Login",
                    "/auth/register --------- | Crear cuenta",
                    "/auth/confirm-account -- | Confirmar cuenta con código de 6 dígitos",
                    "/auth/request-code ----- | Solicitar nuevo código de confirmación",
                    "/auth/forgot-password -- | Solicitar código para restablecer contraseña",
                    "/auth/new-password ----- | Validar código y establecer nueva contraseña",
                    "* ---------------------- | 404 – Pagina no encontrada",
                    "",
                    "",
                    "Private (app layout, requires a valid JWT)",
                    "",
                    "/ -------------------------- | Dashboard - lista de proyectos",
                    "/projects/create ----------- | Crear proyecto",
                    "/projects/:projectId ------- | Detalle de proyecto y tabla de tareas",
                    "/projects/:projectId/edit -- | Editar proyecto",
                    "/projects/:projectId/team -- | Gestionar equipo de proyecto",
                    "/profile ------------------- | Editar perfil",
                    "/profile/password ---------- | Cambiar contraseña",
                ],
            },
        },
        {
            key: {
                en: "Modals driven by query params",
                es: "Manejo de modales via query params",
            },
            value: {
                en: [
                    "Task and team modals read their state from the URL query string via useLocation, making them linkable and keeping browser back/forward navigation useful:",
                    "Query Param ----------------- | Opens",
                    "",
                    "?newTask=true --------------- | Create task modal",
                    "?viewTask=<taskId> ---------- | Task details (status, change log, notes)",
                    "?editTask=<taskId> ---------- | Edit task modal",
                    "?addMember=true ------------- | Add team member modal",
                    "?deleteProject=<projectId> -- | Delete project confirmation (dashboard)\n"
                ],
                es: [
                    "Las ventanas modales de tareas y equipos leen su estado desde los parámetros de consulta de la URL mediante useLocation, lo que permite compartir enlaces y aprovechar la navegación atrás/adelante del navegador:",
                    "Query Param ----------------- | Abre",
                    "",
                    "?newTask=true --------------- | Modal para crear tareas",
                    "?viewTask=<taskId> ---------- | Detalle de tarea (status, change log, notes)",
                    "?editTask=<taskId> ---------- | Modal para editar tarea",
                    "?addMember=true ------------- | Modal para añadir miembro de equipo",
                    "?deleteProject=<projectId> -- | Confirmación para eliminar proyecto (dashboard)\n"
                ],
            },
        },
        {
            key: {
                en: "Server State & Data Synchronization",
                es: "Estado del servidor y sincronización de datos",
            },
            value: {
                en: [
                    "All API requests are handled through TanStack Query's useQuery and useMutation hooks.",
                    "Mutations invalidate the relevant query keys (user, projects, project, editProject, task and projectTeam) to keep the UI synchronized with the API.",
                ],
                es: [
                    "Todas las solicitudes a la API se gestionan mediante los hooks useQuery y useMutation de TanStack Query.",
                    "Las mutaciones invalidan las claves de consulta correspondientes (user, projects, project, editProject, task y projectTeam) para mantener la interfaz sincronizada con la API.",
                ],
            },
        },
        {
            key: {
                en: "Optimistic Updates",
                es: "Actualizaciones optimistas",
            },
            value: {
                en: [
                    "Dragging a task to another Kanban column immediately updates the cached project data using setQueryData, before confirming the change with the API.",
                ],
                es: [
                    "Al arrastrar una tarea a otra columna del tablero Kanban, los datos del proyecto en caché se actualizan inmediatamente mediante setQueryData, antes de confirmar el cambio con la API.",
                ],
            },
        },
        {
            key: {
                en: "Runtime Validation & Type Safety",
                es: "Validación en tiempo de ejecución y seguridad de tipos",
            },
            value: {
                en: [
                    "API responses are validated with Zod's safeParse against the schemas defined in src/types/index.ts.",
                    "TypeScript types are inferred from the same schemas, maintaining a single source of truth for runtime validation and static typing.",
                ],
                es: [
                    "Las respuestas de la API se validan mediante safeParse de Zod utilizando los esquemas definidos en src/types/index.ts.",
                    "Los tipos de TypeScript se infieren a partir de esos mismos esquemas, manteniendo una única fuente de verdad para la validación en tiempo de ejecución y el tipado estático.",
                ],
            },
        },
        {
            key: {
                en: "Form Management & Validation",
                es: "Gestión y validación de formularios",
            },
            value: {
                en: [
                    "Forms are managed with React Hook Form, with validation rules defined alongside each field.",
                    "ProjectForm and TaskForm are reusable components shared between create and edit flows.",
                ],
                es: [
                    "Los formularios se gestionan con React Hook Form, definiendo las reglas de validación junto a cada campo.",
                    "ProjectForm y TaskForm son componentes reutilizables que se comparten entre los flujos de creación y edición.",
                ],
            },
        },
        {
            key: {
                en: "Authentication & Protected Routes",
                es: "Autenticación y rutas protegidas",
            },
            value: {
                en: [
                    "On login, the JWT is stored in localStorage under the AUTH_TOKEN key.",
                    "The Axios request interceptor in src/lib/axios.ts attaches the token to API requests as a Bearer token.",
                    "AppLayout calls useAuth() to load the authenticated user and redirects to /auth/login if the user cannot be loaded.",
                    "Logging out removes the token from localStorage and invalidates the user query.",
                ],
                es: [
                    "Al iniciar sesión, el JWT se guarda en localStorage bajo la clave AUTH_TOKEN.",
                    "El interceptor de solicitudes de Axios en src/lib/axios.ts adjunta el token a las peticiones de la API como un token Bearer.",
                    "AppLayout utiliza useAuth() para cargar al usuario autenticado y redirige a /auth/login si no se puede cargar.",
                    "Al cerrar sesión, se elimina el token de localStorage y se invalida la consulta user.",
                ],
            },
        },
        {
            key: {
                en: "Application Layouts",
                es: "Layouts de la aplicación",
            },
            value: {
                en: [
                    "AppLayout (private), AuthLayout (public) and ProfileLayout (profile tabs) wrap their respective routes using React Router's Outlet component.",
                ],
                es: [
                    "AppLayout (área privada), AuthLayout (área pública) y ProfileLayout (pestañas del perfil) envuelven sus respectivas rutas mediante el componente Outlet de React Router.",
                ],
            },
        },
    ],
    images: {
        architectureImage: {
            src: "/images/projects/uptask_frontend/uptask_frontend_architecture.webp",
            alt: "Project architecture diagram - 4hmartin",
            title: "Project architecture diagram",
            imageFit: "contain",
            imageFormat: "tablet",
        },
        screenshots: [
            {
                src: "/images/projects/uptask_frontend/project_datail_view_1.webp",
                alt: "Project detail view - 4hmartin",
                title: "Project detail view",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_frontend/dashboard_projects_1.webp",
                alt: "Dashboard - 4hmartin",
                title: "Projects dashboard",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_frontend/task_modal_details_1.webp",
                alt: "Task modal details - 4hmartin",
                title: "Task modal details",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_frontend/edit_task_modal_1.webp",
                alt: "Edit task modal - 4hmartin",
                title: "Edit task modal",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_frontend/manage_team_view.webp",
                alt: "Manage team view - 4hmartin",
                title: "Manage team view",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_frontend/add_team_member_modal.webp",
                alt: "Add team member modal - 4hmartin",
                title: "Add team member modal",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_frontend/user_profile_view.webp",
                alt: "User profile view - 4hmartin",
                title: "User profile view",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_frontend/change_password_view.webp",
                alt: "Change password view - 4hmartin",
                title: "Change password view",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_frontend/confirm_account_view.webp",
                alt: "Confirm account with 6 digit code view - 4hmartin",
                title: "Confirm account with 6 digit code view",
                imageFit: "contain",
                imageFormat: "desktop",
            },
        ],
    },
    otherProjects: [
        "uptask-backend",
        "rodriguez-events-website",
        "massagearte-landing-page"
    ],
};
