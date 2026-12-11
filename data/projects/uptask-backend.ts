import type { Project } from "../types";

export const uptaskBackend: Project = {
    slug: "uptask-backend",
    category: "practice",
    name: {
        en: "UPTASK · EXPRESS REST API",
        es: "UPTASK · EXPRESS REST API",
    },
    developmentType: "backend",
    shortDescription: {
        en: "REST API for UpTask, a collaborative project and task manager built on the MERN stack.",
        es: "API REST para UpTask, un gestor colaborativo de proyectos y tareas desarrollado con la pila MERN.",
    },
    publicUrl: "https://uptask.4hmartin.com/",
    // publicPageSpeedReport: "",
    // publicSitemap: "",
    // publicFigmaWireframe: "",
    publicRepo: "https://github.com/4HMartin/uptask_mern_backend",
    mainGif: "/images/projects/uptask_backend/uptask_infographic_diagram.webp",
    mainGifSection: "Home",
    overview: {
        en: [
            "REST API for UpTask, a collaborative project and task manager built on the MERN stack.",
            "This repository contains the backend only: an Express 5 + TypeScript API backed by MongoDB (Mongoose) that handles user accounts, JWT authentication, projects, tasks, team members and task notes.",
        ],
        es: [
            "API REST para UpTask, un gestor colaborativo de proyectos y tareas desarrollado con la pila MERN.",
            "Este repositorio contiene únicamente el backend: una API basada en Express 5 y TypeScript, respaldada por MongoDB (Mongoose), que gestiona las cuentas de usuario, la autenticación JWT, los proyectos, las tareas, los miembros del equipo y las notas de las tareas.",
        ],
    },
    // Read/Add skill on 'messages/<lang>.json' files
    techStack: ["MongoDB", "Mongoose", "NodeJS", "ExpressJS", "Typescript", "JWT", "Express Validator", "Nodemailer"],
    keyFeaturesUser: [
        {
            key: {
                en: "Account verification",
                es: "Verificación de cuentas"
            },
            value: {
                en: ["User accounts with email confirmation via a 6-digit code."],
                es: ["Cuentas de usuario con confirmación por correo electrónico mediante un código de 6 dígitos."]
            },
        },
        {
            key: {
                en: "Password recovery workflow",
                es: "Proceso de recuperación de contraseña"
            },
            value: {
                en: ["Password recovery by email token, plus change-password and profile update for logged-in users."],
                es: ["Recuperación de contraseña mediante un código de seguridad enviado por correo electrónico, además de la posibilidad de cambiar la contraseña y actualizar el perfil para los usuarios que hayan iniciado sesión."]
            },
        },
        {
            key: {
                en: "Projects",
                es: "Proyectos"
            },
            value: {
                en: ["Projects: create, list, read, update and delete. Every project has a manager (owner) and an optional team."],
                es: ["Proyectos: crear, mostrar, leer, actualizar y eliminar. Cada proyecto tiene un responsable (titular) y un equipo opcional."]
            },
        },
        {
            key: {
                en: "Tasks",
                es: "Tareas"
            },
            value: {
                en: ["Tasks inside projects with a status workflow (pending, onHold, inProgress, underReview, completed) and a history of who changed the status."],
                es: ["Tareas incluidas en proyectos con un flujo de trabajo de estados (pendiente, en espera, en curso, en revisión, completada) y un historial de quién ha modificado el estado."]
            },
        },
        {
            key: {
                en: "Toast notifications",
                es: "Notificaciones tipo Toast"
            },
            value: {
                en: ["Lightweight feedback for validation errors and favorite actions."],
                es: ["Mensajes breves sobre los errores de validación y las acciones favoritas."]
            },
        },
        {
            key: {
                en: "Notes",
                es: "Notas"
            },
            value: {
                en: ["Notes on tasks, written by team members and deletable only by their author."],
                es: ["Notas sobre las tareas, redactadas por los miembros del equipo y que solo puede borrar su autor."]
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
├── src/
│   ├── config/
│   │   ├── cors.ts            # CORS whitelist (FRONTEND_URL)
│   │   ├── db.ts              # MongoDB connection
│   │   └── nodemailer.ts      # SMTP transporter
│   ├── controllers/
│   │   ├── AuthController.ts
│   │   ├── NoteController.ts
│   │   ├── ProjectController.ts
│   │   ├── TaskController.ts
│   │   └── TeamController.ts
│   ├── emails/
│   │   └── AuthEmail.ts       # Confirmation and password-reset emails
│   ├── middleware/
│   │   ├── auth.ts            # JWT authentication, attaches req.user
│   │   ├── project.ts         # Loads req.project from :projectId
│   │   ├── task.ts            # Loads req.task, ownership and manager checks
│   │   └── validation.ts      # Returns express-validator errors
│   ├── models/
│   │   ├── Note.ts
│   │   ├── Project.ts
│   │   ├── Task.ts
│   │   ├── Token.ts           # Temporary codes (expire after 10 minutes)
│   │   └── User.ts
│   ├── routes/
│   │   ├── authRoutes.ts      # /api/v1/auth
│   │   └── projectRoutes.ts   # /api/v1/projects (projects, tasks, team, notes)
│   ├── utils/
│   │   ├── auth.ts            # hashPassword / checkPassword (bcrypt)
│   │   ├── jwt.ts             # generateJWT
│   │   └── token.ts           # 6-digit code generator
│   ├── index.ts               # Starts the HTTP server
│   └── server.ts              # Express app, middleware and route mounting
├── package.json
├── tsconfig.json
└── README.md`
        },
        {
            key: {
                en: "JSON Web Token - Login",
                es: "JSON Web Token - Login",
            },
            value: {
                en: [
                    "Login with JWT (Bearer token) and password hashing with bcrypt.",
                ],
                es: [
                    "Inicio de sesión con JWT (token «Bearer») y cifrado de contraseñas con bcrypt.",
                ],
            },
            codeLang: 'typescript',
            code: `import jwt from 'jsonwebtoken';
import {Types} from "mongoose";

type UserPayload = {
    id: Types.ObjectId;
}

export const generateJWT = (payload: UserPayload) => {

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: '180d'
    })
    return token;
}`
        },
        {
            key: {
                en: "Team management",
                es: "Gestión del equipo de proyecto",
            },
            value: {
                en: [
                    "Team management: search users by email and add or remove them from a project.",
                ],
                es: [
                    "Gestión del equipo: busca usuarios por correo electrónico y añádelos o elimínalos de un proyecto."
                ],
            }
        },
        {
            key: {
                en: "Cascade deletes",
                es: "Eliminaciones en cascada",
            },
            value: {
                en: [
                    "Cascade deletes: deleting a project removes its tasks and notes; deleting a task removes its notes.",
                    "Mongoose middleware (pre)"
                ],
                es: [
                    "Eliminaciones en cadena: al eliminar un proyecto, se eliminan sus tareas y notas; al eliminar una tarea, se eliminan sus notas.",
                    "Mongoose middleware (pre)"
                ],
            },
            codeLang: 'typescript',
            code: `// MIDDLEWARE - PRE - WHEN A PROJECT IS DELETED, DELETE ALL TASKS AND NOTES RELATED
ProjectSchema.pre("deleteOne", {document: true}, async function() {
    const projectId = this._id;
    if (!projectId) return;

    // Get related tasks
    const tasks = await Task.find({ project: projectId });
    if (!tasks) return;
    // Loop through tasks and delete related notes
    for (const task of tasks) {
        await Note.deleteMany({ task: task.id });
    }
    // Delete related tasks
    await Task.deleteMany({ project: projectId });
})
`
        },
        {
            key: {
                en: "Input validation",
                es: "Validación de datos de entrada",
            },
            value: {
                en: [
                    "Input validation with express-validator on every route that receives data.",
                ],
                es: [
                    "Validación de entradas con «express-validator» en todas las rutas que reciben datos.",
                ],
            },
            codeLang: 'typescript',
            code: `router.put('/:id',
    // Validation
    param("id").isMongoId().withMessage("Project ID is required"),
    body("projectName").notEmpty().withMessage("Project name is required"),
    body("clientName").notEmpty().withMessage("Client name is required"),
    body("description").notEmpty().withMessage("Description is required"),
    handleInputErrors,
    ProjectController.updateProject
)`
        },
    ],
    images: {
        architectureImage: {
            src: "/images/projects/uptask_backend/uptask_infographic_diagram.webp",
            alt: "Project architecture diagram - 4hmartin",
            title: "Project architecture diagram",
            imageFit: "contain",
            imageFormat: "tablet",
        },
        screenshots: [
            {
                src: "/images/projects/uptask_backend/uptask_rest_api_diagram.webp",
                alt: "ExpressJS REST API - 4hmartin",
                title: "ExpressJS REST API",
                imageFit: "contain",
                imageFormat: "desktop",
            },
            {
                src: "/images/projects/uptask_backend/postman_get_all_projects_endpoint.webp",
                alt: "ExpressJS REST API - Postman screenshot - 4hmartin",
                title: "Postman screenshot - Endpoints collections",
                imageFit: "contain",
                imageFormat: "desktop",
            },
        ],
    },
    otherProjects: [
        "uptask-frontend",
        "rodriguez-events-website",
        "massagearte-landing-page"
    ],
};
