# Startup Stack

*Your Startup Stack — Next.js 14 + FastAPI + PostgreSQL 15 + NextAuth (TypeScript Enforced) is live and ready! Get up and running in 60 seconds.*

## 🤖 **Quick Start with AI Assistant**

1. Copy and paste this line into the agent chat:
   ```bash
   run bash activate_burger.sh
   ```
2. Follow the AI agent's guidance for setup and development

## 🚀 **Your Server is Live**

**Server IP**: `13.217.26.74`  
**Production URL**: https://13.217.26.74

## 🏗️ **What's Running**

- **Frontend**: Next.js 14 on port 3000
- **Backend**: FastAPI on port 8000
- **Database**: PostgreSQL on port 5432

## ⚡ **Quick Start**

### **1. Clone Your Code**
```bash
git clone https://gitlab.com/admin/startup-stack
cd startup-stack
```

### **2. Local Development**
```bash
# Start all services locally
docker-compose logs -f

# Your local app will be available at:
# http://localhost:3000
```

### **3. Connect to Your Server**
```bash
# SSH into your live server
ssh -i serverburger-1-11.pem ubuntu@13.217.26.74

# View your running services
docker ps
```

### **4. Deploy Changes**
```bash
# Use the deployment script to update your server
./scripts/deploy.sh

# Or manually on your server:
ssh -i serverburger-1-11.pem ubuntu@13.217.26.74
cd /path/to/your/app
docker-compose restart
```

## 🔗 **Access Your Applications**

| Service | Local Development | Production |
|---------|------------------|------------|
| **Frontend** | [http://localhost:3000](http://localhost:3000) | [https://13.217.26.74](https://13.217.26.74) |
| **Backend** | [http://localhost:8000](http://localhost:8000) | [https://13.217.26.74:8000](https://13.217.26.74:8000) |


## 📚 **Complete Documentation**

- 📖 **[Complete Technical Guide](ai_devguide_and_readme/startup_stack_complete_readme.md)** - Comprehensive setup and configuration
- 🤖 **[AI Development Guide](ai_devguide_and_readme/startup_stack_ai_instructions.md)** - AI agent instructions and automation
- 📋 **[Development Checklist](ai_devguide_and_readme/development_checklist.md)** - Professional workflow guide


## 🛠️ **Need Help?**

- **Support**: [serverburger.app/help](https://serverburger.app/help)
- **Email**: support@serverburger.app
- **Discord**: [Join our community](https://discord.gg/serverburger)

---

*Built with ❤️ by [Build-A-Server Burger](https://serverburger.app)*
