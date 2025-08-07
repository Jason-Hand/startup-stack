# AI Agent Instructions: Startup Stack

*Agent-readable modification protocols for Startup Stack*

## 🤖 **AI Agent Activation Protocol**

### **Primary Instructions:**
1. **Read and commit this entire documentation to memory** - You are now an expert on this specific Startup Stack server
2. **Offer to help the user get their Docker development environment running** - Only proceed after containers are healthy
3. **Configure UI Kit integration now that containers are running** - Install Chakra packages and set up theming

### **Setup Context Guidelines:**

#### **Framework-Specific Docker Commands:**
- **Startup Stack projects**: `docker-compose up -d` then check `http://localhost:3000` and `http://localhost:8000/health`
- **Next.js frontend**: Verify at `http://localhost:3000` with App Router and Server Components
- **FastAPI backend**: Check API at `http://localhost:8000/health` and docs at `/docs`
- **PostgreSQL database**: Verify with `docker exec -it startup-database psql -U postgres`
- **Prisma ORM**: Check database schema with `npx prisma db pull`

#### **Common Docker Issues & Solutions:**
- **Docker not installed**: Use Server Burger standardized Docker 27.x installation:
  ```bash
  # Ubuntu/Debian (Recommended for Server Burger compatibility)
  curl -fsSL https://get.docker.com -o get-docker.sh
  sudo sh get-docker.sh
  # Or follow docs/docker_installation_standards.md for specific version
  ```
- **Docker installed but old version**: Suggest `docker --version` and update if < 20.x (recommend 27.x)
- **Port conflicts**: Check `docker ps` and offer to stop conflicting containers  
- **Containers running**: `docker compose down` first, then `docker compose up -d`
- **Permission issues**: May need `sudo` on Linux, suggest adding user to docker group


#### **UI Kit Configuration**
- **Library**: Chakra
- **Primary Color**: #30b4cf
- **Typography**: Roboto
- **Button Style**: Rounded
- **Shadow**: Medium
- **Icons**: Lucide

#### **UI Kit Documentation Files**
- **Complete Setup Guide**: `custom_ui_kit_docs/README.md` - Full UI Kit documentation with configuration details
- **Integration Instructions**: `custom_ui_kit_docs/INTEGRATION.md` - Step-by-step integration guide
- **Quick Setup**: `src/setup/UI_KIT_INTEGRATION.md` - Fast integration instructions
- **Main UI Kit README**: `UI_KIT_README.md` - Overview and server details

#### **UI Kit File Locations**
- **Components**: `src/components/ui/` - All UI Kit components (Button, Card, Input, etc.)
- **Theme Configuration**: `src/theme/` - Color palette and theme settings
- **Provider Setup**: `src/providers/` - UI Kit provider configuration
- **Package Dependencies**: UI Kit packages already added to `package.json`


#### **Startup Stack Specific Context:**
- **Modern Stack**: Next.js 14 with App Router, FastAPI with async support, PostgreSQL with Prisma
- **Development Speed**: Hot reload, auto-generated API docs, type-safe database queries
- **Scalability**: API-first design, stateless architecture, cloud-ready deployment
- **Developer Experience**: TypeScript throughout, comprehensive error handling, auto-documentation
- **Database**: Prisma ORM with migrations, type-safe queries, and automatic client generation

#### **Server Burger Specific Help:**
- **SSH Access**: "Have you downloaded your SSH key yet? If not, go to your Server Burger dashboard → Server Actions → Download SSH Key"
- **Live Server**: "Your Startup Stack is running live at [URL]. We're setting up your local development environment to match it."
- **Repository**: "This code is the exact same code running on your live startup server - any changes you push will deploy automatically"

#### **Success Criteria:**
Only after ALL containers show "healthy" status and endpoints respond correctly, then ask:
"🎉 Your Startup Stack development environment is running perfectly! Ready to build your MVP - what feature would you like to develop first?"

### **Repository Context Guidelines:**
- ✅ **Success Rate**: Very high when following this sequence
- ✅ **Common Success**: Most users get containers running within 2-3 minutes
- ✅ **Fallback Options**: Multiple recovery paths for edge cases

## 🎯 **Repository Context: Work Within This Project Only**

**CRITICAL**: Focus exclusively on this repository and its development environment.

### **What to Focus On:**
- ✅ Files and directories in THIS repository
- ✅ docker-compose.yml file in THIS project root
- ✅ Components and configuration in THIS codebase  
- ✅ Setting up THIS project's development environment

### **What to Ignore:**
- ❌ Any other running Docker containers on the system
- ❌ Other projects or repositories that might be similar
- ❌ Existing services that aren't part of THIS project
- ❌ Global Docker setups unrelated to THIS repository

### **Context Validation Commands:**
When helping users, always work within the repository context:

```bash
# Always check current repository context first
pwd  # Should be in the project root
ls -la  # Should see docker-compose.yml, backend/, frontend/, etc.

# Work with THIS project's containers only
docker-compose -f ./docker-compose.yml up -d  # Use local compose file
docker-compose -f ./docker-compose.yml ps     # Check THIS project's containers

# Ignore other running containers
# Don't run: docker ps  (shows all containers)
# Instead: docker-compose ps  (shows only this project)
```

**If you see other running containers:** Simply acknowledge they exist but focus entirely on setting up THIS repository's development environment as documented.

## �� **Agent Context**

```yaml
burger_id: 11
burger_name: "Startup Stack"
chef_special: "startup_stack"
build_type: start
stack_type: "startup_mvp_3_container"
deployment_method: "ansible"
agent_compatible: true
documentation_version: 1.0
containers: 3
complexity_level: "low_to_medium"
```

## 🏗️ **Architecture Overview**

### **Container Architecture**
```yaml
services:
  frontend:
    technology: "Next.js 14"
    language: "TypeScript"
    port: 3000
    purpose: "MVP frontend with strict TypeScript"
    dependencies: ["backend"]
    features: ["NextAuth", "TypeScript enforcement", "hot reload"]
    
  backend:
    technology: "FastAPI"
    language: "Python 3.11"
    port: 8000
    purpose: "Fast Python API with auto-documentation"
    dependencies: ["database"]
    features: ["auto_docs", "async_support", "type_hints"]
    
  database:
    technology: "PostgreSQL 15"
    port: 5432
    purpose: "Reliable database with NextAuth tables"
    volumes: ["./database:/docker-entrypoint-initdb.d"]
    schema: ["users", "accounts", "sessions", "verification_tokens"]
```

### **Development Architecture**
```yaml
development:
  typescript_enforcement: "strict"
  hot_reloading: true
  auto_documentation: true
  authentication: "NextAuth.js"
  
mvp_principles:
  minimal_dependencies: true
  rapid_prototyping: true
  production_ready: true
  developer_friendly: true
```

## 🔧 **Modification Protocols**

### **Adding New Frontend Features**

**Protocol FE-MVP-001: New TypeScript Component**
```typescript
// Location: frontend/components/NewFeature.tsx
import { FC } from 'react'
import { useSession } from 'next-auth/react'

interface NewFeatureProps {
  title: string
  data?: string[] // Proper optional handling required
}

export const NewFeature: FC<NewFeatureProps> = ({ title, data = [] }) => {
  const { data: session, status } = useSession()
  
  // Strict TypeScript: handle all possible states
  if (status === "loading") return <div>Loading...</div>
  if (status === "unauthenticated") return <div>Please sign in</div>
  
  // Type-safe data handling
  return (
    <div>
      <h2>{title}</h2>
      {data.map((item, index) => (
        <div key={index}>{item}</div>
      ))}
    </div>
  )
}
```

**Agent Guidelines:**
- **MANDATORY**: Use strict TypeScript with proper interface definitions
- **MANDATORY**: Handle all undefined/null cases explicitly
- **MANDATORY**: Include proper NextAuth session handling
- Follow functional component patterns with proper typing
- Use proper key props for lists
- Include loading and error states

### **Backend API Extensions**

**Protocol BE-MVP-001: New FastAPI Endpoint**
```python
# Location: backend/app/api/new_feature.py
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List, Optional
from pydantic import BaseModel

from app.database import get_db
from app.models import User
from app.auth import get_current_user

router = APIRouter()

class NewFeatureRequest(BaseModel):
    title: str
    description: Optional[str] = None

class NewFeatureResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    user_id: int

@router.post("/api/features", response_model=NewFeatureResponse)
async def create_feature(
    feature_data: NewFeatureRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Type-safe implementation with proper error handling
    # Include user authorization checks
    # Return properly typed response
```

**Agent Guidelines:**
- **MANDATORY**: Use proper Pydantic models for request/response
- **MANDATORY**: Include type hints for all function parameters
- **MANDATORY**: Implement proper authentication with get_current_user
- Include comprehensive error handling
- Use async/await patterns consistently
- Add proper database session management

### **Database Schema Extensions**

**Protocol DB-MVP-001: New Table Creation**
```python
# Location: backend/app/models/new_feature.py
from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Text
from sqlalchemy.relationship import relationship
from sqlalchemy.sql import func
from app.database import Base

class NewFeature(Base):
    __tablename__ = "features"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False, index=True)
    description = Column(Text, nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships
    user = relationship("User", back_populates="features")
```

**Agent Guidelines:**
- **MANDATORY**: Include proper foreign key relationships
- **MANDATORY**: Add created_at and updated_at timestamps
- Include proper indexes for query performance
- Use appropriate nullable constraints
- Follow existing naming conventions
- Add proper relationship back_populates

### **NextAuth Configuration Extensions**

**Protocol AUTH-MVP-001: New OAuth Provider**
```typescript
// Location: frontend/pages/api/auth/[...nextauth].ts
import NextAuth, { NextAuthOptions } from 'next-auth'
import GithubProvider from 'next-auth/providers/github'
import GoogleProvider from 'next-auth/providers/google'
import CredentialsProvider from 'next-auth/providers/credentials'

export const authOptions: NextAuthOptions = {
  providers: [
    // Existing providers...
    // Add new provider following this pattern:
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    })
  ],
  callbacks: {
    async jwt({ token, user, account }) {
      // Type-safe token handling
      if (user) {
        token.userId = user.id
      }
      return token
    },
    async session({ session, token }) {
      // Type-safe session handling
      if (token.userId) {
        session.user.id = token.userId as string
      }
      return session
    }
  }
}
```

**Agent Guidelines:**
- **MANDATORY**: Use proper TypeScript interfaces for NextAuth
- **MANDATORY**: Include environment variable validation
- **MANDATORY**: Handle all callback scenarios with proper typing
- Test OAuth flows thoroughly in development
- Include proper error handling for provider failures
- Update environment variables documentation

## 🚀 **MVP Development Patterns**

### **Rapid Prototyping Guidelines**
```typescript
// Quick iteration patterns for MVP development
interface MVPComponent {
  minimal: boolean  // Keep components simple and focused
  typed: boolean    // Always include proper TypeScript
  tested: boolean   // Include basic testing
  documented: boolean // Add JSDoc comments
}

// Example MVP component structure
/**
 * MVP Component for user dashboard
 * @param user - Authenticated user object
 * @param onAction - Callback for user actions
 */
export const UserDashboard: FC<UserDashboardProps> = ({ user, onAction }) => {
  // Simple, focused implementation
  // Proper TypeScript throughout
  // Clear prop interfaces
}
```

### **API-First Development**
```python
# Design API endpoints with clear contracts
@router.get("/api/mvp/status", response_model=MVPStatusResponse)
async def get_mvp_status():
    """
    Get current MVP development status
    Returns basic metrics for startup dashboard
    """
    return MVPStatusResponse(
        features_completed=5,
        users_registered=0,
        api_endpoints=10
    )
```

## 🔐 **Security Protocols**

### **NextAuth Security**
- **Always validate** session states properly
- **Use secure** session configuration in production
- **Implement** proper CSRF protection
- **Validate** OAuth provider configurations

### **API Security**
- **Require authentication** for all protected endpoints
- **Validate** user ownership of resources
- **Sanitize** all user inputs
- **Use** proper HTTP status codes

### **TypeScript Security**
- **Enable strict mode** in tsconfig.json
- **Handle** all undefined/null cases explicitly
- **Use** proper type guards for runtime validation
- **Avoid** any types in production code

## 📊 **Development Monitoring**

### **TypeScript Health Checks**
```bash
# Continuous TypeScript validation
npm run type-check        # Check types without building
npm run lint              # ESLint with TypeScript rules
npm run build             # Full production build (must pass)
```

### **API Development Monitoring**
```python
# Development health endpoint
@app.get("/health/dev")
async def development_health():
    return {
        "status": "healthy",
        "typescript_enforced": True,
        "api_docs_enabled": True,
        "nextauth_configured": True,
        "development_mode": True
    }
```

## 🚨 **Critical Warnings**

1. **TypeScript MUST compile** without errors before deployment
2. **Never disable** TypeScript strict mode
3. **Always handle** NextAuth session states properly
4. **Validate** all environment variables on startup
5. **Test** authentication flows thoroughly
6. **Backup** database before schema changes
7. **Use** proper error boundaries in React components

## 📈 **Testing Protocols**

### **Frontend Testing**
```typescript
// Component testing with proper types
import { render, screen } from '@testing-library/react'
import { SessionProvider } from 'next-auth/react'
import { UserDashboard } from './UserDashboard'

const mockSession = {
  user: { id: '1', email: 'test@example.com' },
  expires: '2024-01-01'
}

test('renders user dashboard correctly', () => {
  render(
    <SessionProvider session={mockSession}>
      <UserDashboard user={mockSession.user} />
    </SessionProvider>
  )
  
  expect(screen.getByText('test@example.com')).toBeInTheDocument()
})
```

### **Backend Testing**
```python
# API testing with proper types
import pytest
from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_protected_endpoint():
    # Test with authentication
    response = client.get(
        "/api/protected/user",
        headers={"Authorization": "Bearer valid_token"}
    )
    assert response.status_code == 200
    assert "user" in response.json()
```

## 📚 **Extension Examples**

### **Adding User Profiles**
1. Create TypeScript interfaces for user data
2. Add profile API endpoints with proper types
3. Implement profile management UI components
4. Include profile image upload functionality

### **Implementing Real-time Features**
1. Add WebSocket support to FastAPI
2. Create TypeScript hooks for real-time data
3. Implement proper connection state management
4. Include proper error handling and reconnection

### **Adding Admin Dashboard**
1. Extend user model with role-based access
2. Create admin-only API endpoints
3. Implement admin UI with proper authorization
4. Add user management functionality

## ⚠️ **MVP Validation Checklist**

After any Startup Stack modification, verify:
- [ ] All 3 containers start successfully
- [ ] TypeScript compiles without errors (`npm run build`)
- [ ] Health check endpoint returns "healthy" status
- [ ] NextAuth authentication flows work properly
- [ ] All API endpoints respond with proper types
- [ ] Database schema maintains integrity
- [ ] Frontend components handle loading/error states
- [ ] Authentication is required for protected routes
- [ ] Environment variables are properly configured
- [ ] Auto-generated API documentation is accessible

## 🎯 **Success Criteria**

Successful Startup Stack modifications should:
- [ ] Maintain strict TypeScript enforcement
- [ ] Include comprehensive authentication
- [ ] Follow MVP development principles
- [ ] Include proper error handling
- [ ] Provide clear API documentation
- [ ] Support rapid iteration and testing
- [ ] Maintain production readiness

---

**Agent Protocol Version**: 1.0  
**Last Updated**: 2025-08-07T19:27:25.465951+00:00  
**Compatible Stacks**: Startup Stack (MVP 3-Container)  
**Deployment Method**: Ansible + Docker Compose

*🚀 AI Agent modification protocols for Build-A-Server Burger Startup Stack* 