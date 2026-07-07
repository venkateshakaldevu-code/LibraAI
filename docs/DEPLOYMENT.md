# LibraAI Deployment Guide

## Quick Start (Development)

```bash
# 1. Clone & install
git clone https://github.com/your-org/libra-ai.git && cd libra-ai
npm run install:all

# 2. Configure environment
cp backend/.env.example backend/.env  # Edit values
cp frontend/.env.example frontend/.env

# 3. Set up database
createdb libraai
npm run db:schema
npm run db:seed

# 4. Start both services
npm run dev
# Frontend: http://localhost:3000
# Backend:  http://localhost:5000
```

## Production Checklist

### Pre-deployment
- [ ] `NODE_ENV=production` in backend `.env`
- [ ] Strong unique `JWT_SECRET` and `JWT_REFRESH_SECRET` (32+ chars)
- [ ] PostgreSQL SSL enabled
- [ ] All demo passwords changed in `seed.sql`
- [ ] HTTPS configured (TLS certificate)
- [ ] Firewall rules: only ports 80, 443 exposed

### Build & Deploy
```bash
npm run build         # Builds both frontend and backend

# Serve static frontend with Nginx
# Point /api proxy to http://localhost:5000

# Start backend with PM2
cd backend
pm2 start dist/server.js --name libra-api -i max
pm2 save && pm2 startup
```

### Nginx Config Example
```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate     /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    # Frontend
    root /var/www/libra-ai/frontend/dist;
    index index.html;
    try_files $uri $uri/ /index.html;

    # Backend API proxy
    location /api/ {
        proxy_pass         http://localhost:5000;
        proxy_set_header   Host $host;
        proxy_set_header   X-Real-IP $remote_addr;
        proxy_set_header   X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header   X-Forwarded-Proto $scheme;
    }

    # Uploaded files
    location /uploads/ {
        alias /var/www/libra-ai/backend/uploads/;
    }
}
```

### Database Backup
```bash
# Daily backup with cron
0 2 * * * pg_dump libraai > /backups/libraai-$(date +\%F).sql
```

### Environment Checklist
```
✅ JWT_SECRET — random 64-char string
✅ DATABASE_URL — production PostgreSQL URL
✅ SMTP credentials — for password reset emails
✅ FRONTEND_URL — your production domain
✅ NODE_ENV=production
```
