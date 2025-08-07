# Startup Stack

*Startup Stack — Next.js + FastAPI + PostgreSQL + NextAuth*

## 🚀 **Startup Stack Overview**

This is a **Startup Stack** chef special from Build-A-Server Burger — a lean, fast-deploying stack designed for MVPs, startups, and rapid prototyping with professional authentication and TypeScript enforcement.

### **Stack Components**

| Component | Technology | Port | Purpose |
|-----------|------------|------|---------|
| **Frontend** | Next.js 14 (TypeScript) | 3000 | Modern React frontend with TypeScript enforcement |
| **Backend** | FastAPI (Python) | 8000 | Fast Python API with automatic documentation |
| **Database** | PostgreSQL 15 | 5432 | Reliable database with NextAuth compatibility |
| **Authentication** | NextAuth.js | N/A | OAuth and session management |

### **Startup Features**

✅ **TypeScript Enforcement** with strict configuration and build failures  
✅ **NextAuth OAuth** with Google, GitHub, and credentials  
✅ **FastAPI Auto-docs** with automatic OpenAPI generation  
✅ **NextAuth Database** with user sessions and accounts  
✅ **Rapid Development** with hot reloading and instant feedback  
✅ **Production Ready** with professional authentication flows  
✅ **Minimal Dependencies** optimized for speed and maintainability  

## 🏗️ **Deployment Architecture**

This Startup Stack is deployed using **Ansible automation** for professional DevOps practices:

- **Modular Roles**: Each component deployed via separate Ansible roles
- **Template System**: Jinja2 templates for all configuration files  
- **Idempotent Deployment**: Safe to run multiple times
- **Error Handling**: Task-level validation and rollback capabilities

## 🚀 **Quick Start**

### **Prerequisites**

- Docker and Docker Compose installed
- Git for version control
- Node.js 18+ (for local development)
- Python 3.11+ (for local development)

### **1. Clone Your Repository**

```bash
git clone https://gitlab.com/admin/startup-stack
cd startup-stack
```

### **2. Environment Setup**

```bash
# Copy environment template
cp .env.example .env

# Configure NextAuth
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000

# Add OAuth provider credentials (optional)
GITHUB_ID=your_github_client_id
GITHUB_SECRET=your_github_client_secret
GOOGLE_ID=your_google_client_id  
GOOGLE_SECRET=your_google_client_secret
```

### **3. Start the Startup Stack**

```bash
# Start all services
docker-compose logs -f

# View logs (all services)
docker-compose logs -f

# View specific service logs
docker-compose logs -f frontend
docker-compose logs -f backend
```

### **4. Access Your Applications**

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | [http://localhost:3000](http://localhost:3000) | Next.js application with authentication |
| **Backend API** | [http://localhost:8000](http://localhost:8000) | FastAPI with automatic documentation |
| **API Docs** | [http://localhost:8000/docs](http://localhost:8000/docs) | Interactive API documentation |
| **Health Check** | [http://localhost:8000/health](http://localhost:8000/health) | System health monitoring |

## 💻 **Development Features**

Your Startup Stack includes developer-friendly features:

### **TypeScript Enforcement**
```bash
# TypeScript builds with strict configuration
npm run type-check

# Build will fail on TypeScript errors
npm run build

# Expected strict TypeScript configuration:
# - "strict": true
# - "noUncheckedIndexedAccess": true  
# - "exactOptionalPropertyTypes": true
```

### **NextAuth Integration**
```bash
# Test authentication endpoints
curl -s http://localhost:3000/api/auth/providers | jq .

# Expected providers:
# {
#   "github": {...},
#   "google": {...},
#   "credentials": {...}
# }
```

### **FastAPI Auto-Documentation**
```bash
# Interactive API documentation
open http://localhost:8000/docs

# OpenAPI schema
curl -s http://localhost:8000/openapi.json | jq .
```

## ⚙️ **Configuration**

### **Environment Variables**

Key environment variables for your Startup Stack:

```bash
# Database Configuration
DATABASE_URL=
POSTGRES_DB=
POSTGRES_USER=
POSTGRES_PASSWORD=

# NextAuth Configuration
NEXTAUTH_SECRET=
NEXTAUTH_URL=

# OAuth Providers (Optional)
GITHUB_ID=
GITHUB_SECRET=
GOOGLE_ID=
GOOGLE_SECRET=

# Development Configuration
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### **TypeScript Configuration**

Your stack enforces strict TypeScript with `tsconfig.json`:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

### **OAuth Provider Setup**

**GitHub OAuth:**
1. GitHub Settings → Developer settings → OAuth Apps
2. **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
3. Copy Client ID and Client Secret to `.env`

**Google OAuth:**
1. Google Cloud Console → APIs & Services → Credentials
2. **Authorized redirect URIs**: `http://localhost:3000/api/auth/callback/google`
3. Copy Client ID and Client Secret to `.env`

## 🔧 **Development Workflow**

### **Frontend Development**

```bash
# Install dependencies with TypeScript checking
cd frontend && npm install

# Start development server with type checking
npm run dev

# Type check without running
npm run type-check

# Build for production (fails on TypeScript errors)
npm run build
```

### **Backend Development**

```bash
# Install dependencies
cd backend && pip install -r requirements.txt

# Start development server with auto-reload
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# Run tests
pytest

# Check API documentation
open http://localhost:8000/docs
```

### **Database Management**

```bash
# Connect to PostgreSQL
docker-compose exec database psql -U  -d 

# View NextAuth tables
\dt

# Expected NextAuth tables:
# accounts, sessions, users, verification_tokens
```

## 📊 **Health Monitoring**

Your Startup Stack includes comprehensive health monitoring:

```bash
# Check all service status
curl -s http://localhost:8000/health | jq .

# Expected response:
# {
#   "status": "healthy",
#   "backend": "FastAPI",
#   "database": "connected",
#   "nextauth": "configured",
#   "typescript": "enforced",
#   "startup_features": [6]
# }
```

### **Development Health**
```bash
# Check TypeScript compilation
cd frontend && npm run type-check

# Check Python linting
cd backend && flake8 .

# Check database connectivity
docker-compose exec backend python -c "import psycopg2; print('DB OK')"
```

### **API Health**
```bash
# Test protected endpoints
curl -s http://localhost:8000/api/protected/user | jq .

# Test NextAuth session
curl -s http://localhost:3000/api/auth/session | jq .
```

## 🔐 **Authentication**

### **NextAuth.js Features**

✅ **OAuth Providers**: Google, GitHub, custom credentials  
✅ **Session Management**: Secure JWT-based sessions  
✅ **User Management**: Automatic user creation and profiles  
✅ **Protected Routes**: Client and server-side protection  
✅ **TypeScript Support**: Full type safety for auth flows  

### **Authentication Flow**

1. **Sign In**: User clicks sign in button
2. **Provider Selection**: Choose OAuth provider or credentials
3. **OAuth Flow**: Redirect to provider for authorization
4. **Callback**: NextAuth handles provider callback
5. **Session Creation**: JWT session created and stored
6. **Protected Access**: Access to protected routes and API

### **Example Usage**

```typescript
// Client-side authentication
import { useSession, signIn, signOut } from 'next-auth/react'

export default function Component() {
  const { data: session, status } = useSession()
  
  if (status === "loading") return <p>Loading...</p>
  if (status === "unauthenticated") return <button onClick={() => signIn()}>Sign in</button>
  
  return (
    <div>
      <p>Signed in as {session.user.email}</p>
      <button onClick={() => signOut()}>Sign out</button>
    </div>
  )
}
```

## 🚨 **Troubleshooting**

### **Common Issues**

**TypeScript compilation errors:**
```bash
# Check TypeScript configuration
cat frontend/tsconfig.json

# Run type checking
cd frontend && npm run type-check

# Fix common issues: add proper types, handle undefined values
```

**NextAuth configuration errors:**
```bash
# Verify NextAuth configuration
curl http://localhost:3000/api/auth/providers

# Check environment variables
cat .env | grep NEXTAUTH

# Verify OAuth provider settings
```

**Container connection issues:**
```bash
# Check container networking
docker-compose ps

# Verify frontend can reach backend
docker-compose exec frontend curl http://backend:8000/health

# Check database connectivity
docker-compose exec backend python -c "import psycopg2; print('DB Connected')"
```

**Database schema issues:**
```bash
# Verify NextAuth tables exist
docker-compose exec database psql -U  -d  -c "\dt"

# Recreate database schema
docker-compose down -v && docker-compose up
```

## 📚 **Documentation**

- **API Documentation**: [http://localhost:8000/docs](http://localhost:8000/docs)
- **NextAuth Documentation**: [https://next-auth.js.org](https://next-auth.js.org)
- **Next.js Documentation**: [https://nextjs.org/docs](https://nextjs.org/docs)
- **FastAPI Documentation**: [https://fastapi.tiangolo.com](https://fastapi.tiangolo.com)
- **TypeScript Documentation**: [https://www.typescriptlang.org/docs](https://www.typescriptlang.org/docs)

## 🏆 **Production Checklist**

Before deploying to production:

- [ ] **TypeScript Build**: Ensure `npm run build` passes without errors
- [ ] **OAuth Production**: Configure production OAuth applications
- [ ] **Environment Variables**: Set production values in `.env.prod`
- [ ] **Database Migration**: Plan database schema deployment
- [ ] **SSL Certificates**: Configure HTTPS for production
- [ ] **Session Security**: Use secure session configuration
- [ ] **API Documentation**: Review and finalize API endpoints
- [ ] **User Management**: Test complete authentication flows

## 🎯 **Next Steps**

1. **Customize Authentication**: Add additional OAuth providers or custom auth
2. **Build Your API**: Extend the FastAPI backend with your business logic
3. **Design Your Frontend**: Create your application UI with Next.js
4. **Add User Management**: Implement user profiles and role-based access
5. **Set Up Analytics**: Add user tracking and application metrics
6. **Deploy to Production**: Configure production environment and deployment

## 📞 **Support**

- **Repository Issues**: Use GitLab issues for project-specific problems
- **Build-A-Server Burger Support**: [https://serverburger.app/help](https://serverburger.app/help)
- **Email Support**: support@serverburger.app
- **Community**: [https://community.serverburger.app](https://community.serverburger.app)

---

**Build Type**: Start  
**Generated**: 2025-08-07T19:27:25.465951+00:00  
**Stack**: Startup Stack (MVP 3-Container)  
**Deployment**: Ansible-powered DevOps automation  

*🚀 Built with Build-A-Server Burger — Startup infrastructure made simple* 