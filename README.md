CRUD NestJS + Postgres + Docker + Flutter

Este proyecto es una aplicación completa de gestión de usuarios (CRUD) que utiliza NestJS para el backend, PostgreSQL como base de datos, Docker para la orquestación y Flutter para el frontend multiplataforma (Android, iOS y Web).

Características

Backend API REST: desarrollada con NestJS.

Base de datos relacional: PostgreSQL.

Frontend moderno: Flutter (compatible con móvil/emulador/web).

Contenedores: Docker y docker-compose para ejecución sencilla.

Funcionalidad CRUD: Crear, leer, actualizar y eliminar usuarios.

Gestión de estados y validaciones en ambos lados.

Código limpio y estructurado en carpetas.

Estructura del repositorio

/

├── api-mapia/              # Backend NestJS (API REST)

├── user_crud_app/          # Frontend Flutter (App CRUD Usuarios)

├── docker-compose.yml      # Orquestador de servicios con Docker

├── package.json / lock     # Dependencias backend

└── README.md               

Requisitos

- NestJS, Node.js y npm

- Docker y Docker Compose

- Flutter SDK

- Git

Instalación y ejecución
1. Clona el repositorio
   https://github.com/Bokiron/CRUD-NestJS-postgres-Docker-Flutter.git

2. Levanta la BBDD y el backend
   docker-compose up --build(comando para levantar BBDD)
   npm run start:dev (comando para levantar el back, correrá en http://localhost:3000

3. Instala dependencias del frontend y ejecútalo
   cd user_crud_app
   flutter pub get
   flutter run
   - Si usas emulador Android, asegúrate que Flutter use la IP 10.0.2.2 para acceder al backend.
   - Modifica api_service.dart si lo ejecutas en dispositivo físico.

Cofiguración importante

.env: Configura variables de entorno para el backend (api-mapia/.env).

.gitignore: Excluye archivos como node_modules/, build/, y .env.

Uso

Ver, crear, editar y eliminar usuarios desde la app Flutter.

El backend expone endpoints en /users (GET, POST, PATCH, DELETE).

Autor, Bokiron

