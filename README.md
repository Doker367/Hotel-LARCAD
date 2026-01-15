# Hotel Playa - Premium Web Application

Aplicación web premium para reservas de hotel con enfoque en diseño moderno y arquitectura hexagonal.

## 🚀 Instalación y Ejecución

### Requisitos previos
- Docker Desktop
- Node.js (opcional, para desarrollo local)

### Ejecución con Docker (Recomendado)
```bash
docker-compose up --build
```
La aplicación estará disponible en:
- Frontend: `http://localhost:80`
- Backend API: `http://localhost:3000`

### Ejecución Manual (Desarrollo)

**Backend:**
```bash
cd backend
npm install
npm run dev
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 🏗 Arquitectura

**Backend:** Node.js + Express
- Arquitectura Hexagonal (Ports & Adapters)
- Dominio puro desacoplado
- Repositorios en memoria (fácilmente reemplazables por DB real)

**Frontend:** React + Vite
- Tailwind CSS para estilos
- Framer Motion para animaciones
- Glassmorphism y diseño responsive

## 🎨 Paleta de Colores
- #505050, #A9A9A9, #2E2E2E, #F5F5F5
