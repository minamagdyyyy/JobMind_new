# JobMind Deployment Guide

## 🚀 Production Deployment Instructions

This guide provides step-by-step instructions for deploying JobMind to production environments.

## 📋 Prerequisites

### System Requirements
- **Server**: Ubuntu 20.04+ or CentOS 8+
- **Python**: 3.11+
- **Node.js**: 20+
- **Memory**: Minimum 2GB RAM (4GB recommended)
- **Storage**: Minimum 20GB SSD
- **Network**: SSL certificate for HTTPS

### Required Services
- **Database**: PostgreSQL 13+ or MongoDB 5+
- **Cache**: Redis 6+
- **Web Server**: Nginx 1.18+
- **Process Manager**: PM2 or Supervisor

## 🔧 Environment Setup

### 1. Server Preparation

```bash
# Update system packages
sudo apt update && sudo apt upgrade -y

# Install required packages
sudo apt install -y python3.11 python3.11-pip nodejs npm nginx redis-server postgresql postgresql-contrib

# Install PM2 for process management
sudo npm install -g pm2

# Create application user
sudo useradd -m -s /bin/bash jobmind
sudo usermod -aG sudo jobmind
```

### 2. Database Setup

#### PostgreSQL Setup
```bash
# Switch to postgres user
sudo -u postgres psql

# Create database and user
CREATE DATABASE jobmind_db;
CREATE USER jobmind_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE jobmind_db TO jobmind_user;
\q
```

#### Redis Setup
```bash
# Configure Redis
sudo systemctl enable redis-server
sudo systemctl start redis-server

# Test Redis connection
redis-cli ping
```

### 3. Application Deployment

```bash
# Switch to application user
sudo su - jobmind

# Clone repository
git clone <your-repository-url> /home/jobmind/jobmind-app
cd /home/jobmind/jobmind-app

# Create virtual environment
python3.11 -m venv venv
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Install Node.js dependencies (if needed)
npm install
```

### 4. Environment Configuration

Create production environment file:

```bash
# Create .env file
cat > /home/jobmind/jobmind-app/.env << EOF
# Application Settings
FLASK_ENV=production
FLASK_DEBUG=False
SECRET_KEY=your_super_secret_key_here

# Database Configuration
DATABASE_URL=postgresql://jobmind_user:your_secure_password@localhost/jobmind_db

# Redis Configuration
REDIS_URL=redis://localhost:6379/0

# OpenAI Configuration
OPENAI_API_KEY=your_openai_api_key
OPENAI_API_BASE=https://api.openai.com/v1

# LinkedIn OAuth
LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret
LINKEDIN_REDIRECT_URI=https://yourdomain.com/api/linkedin/callback

# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
GOOGLE_REDIRECT_URI=https://yourdomain.com/api/auth/google/callback

# Paymob Payment Gateway
PAYMOB_API_KEY=your_paymob_api_key
PAYMOB_INTEGRATION_ID=your_paymob_integration_id
PAYMOB_IFRAME_ID=your_paymob_iframe_id

# File Upload Settings
UPLOAD_FOLDER=/home/jobmind/jobmind-app/uploads
MAX_CONTENT_LENGTH=16777216

# Email Configuration (optional)
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password

# Domain Configuration
DOMAIN=yourdomain.com
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
EOF

# Set proper permissions
chmod 600 /home/jobmind/jobmind-app/.env
```

### 5. Database Migration

```bash
# Run database migrations (if you have them)
cd /home/jobmind/jobmind-app
source venv/bin/activate
python manage.py db upgrade  # If using Flask-Migrate

# Or run initialization script
python init_db.py
```

## 🌐 Web Server Configuration

### Nginx Configuration

Create Nginx configuration:

```bash
sudo cat > /etc/nginx/sites-available/jobmind << 'EOF'
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;

    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    ssl_protocols TLSv1.2 TLSv1.3;
    ssl_ciphers ECDHE-RSA-AES256-GCM-SHA512:DHE-RSA-AES256-GCM-SHA512:ECDHE-RSA-AES256-GCM-SHA384:DHE-RSA-AES256-GCM-SHA384;
    ssl_prefer_server_ciphers off;

    # Security Headers
    add_header X-Frame-Options DENY;
    add_header X-Content-Type-Options nosniff;
    add_header X-XSS-Protection "1; mode=block";
    add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload";

    # File Upload Size
    client_max_body_size 20M;

    # Static Files
    location /static/ {
        alias /home/jobmind/jobmind-app/static/;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /uploads/ {
        alias /home/jobmind/jobmind-app/uploads/;
        expires 1y;
        add_header Cache-Control "public";
    }

    # API Routes
    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_connect_timeout 60s;
        proxy_send_timeout 60s;
        proxy_read_timeout 60s;
    }

    # Frontend Routes (if serving React build)
    location / {
        try_files $uri $uri/ /index.html;
        root /home/jobmind/jobmind-app/build;
        index index.html;
    }

    # Error Pages
    error_page 404 /404.html;
    error_page 500 502 503 504 /50x.html;
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/jobmind /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### SSL Certificate Setup

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Set up auto-renewal
sudo crontab -e
# Add this line:
# 0 12 * * * /usr/bin/certbot renew --quiet
```

## 🔄 Process Management

### PM2 Configuration

Create PM2 ecosystem file:

```bash
cat > /home/jobmind/jobmind-app/ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'jobmind-api',
    script: 'main.py',
    interpreter: '/home/jobmind/jobmind-app/venv/bin/python',
    cwd: '/home/jobmind/jobmind-app',
    instances: 2,
    exec_mode: 'cluster',
    env: {
      FLASK_ENV: 'production',
      PORT: 5000
    },
    error_file: '/home/jobmind/logs/api-error.log',
    out_file: '/home/jobmind/logs/api-out.log',
    log_file: '/home/jobmind/logs/api-combined.log',
    time: true,
    max_memory_restart: '1G',
    node_args: '--max-old-space-size=1024'
  }]
};
EOF

# Create logs directory
mkdir -p /home/jobmind/logs

# Start application with PM2
cd /home/jobmind/jobmind-app
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## 📊 Monitoring & Logging

### Log Configuration

```bash
# Create log rotation configuration
sudo cat > /etc/logrotate.d/jobmind << 'EOF'
/home/jobmind/logs/*.log {
    daily
    missingok
    rotate 52
    compress
    delaycompress
    notifempty
    create 644 jobmind jobmind
    postrotate
        pm2 reload jobmind-api
    endscript
}
EOF
```

### Health Check Script

```bash
cat > /home/jobmind/jobmind-app/health_check.py << 'EOF'
#!/usr/bin/env python3
import requests
import sys
import time

def check_health():
    try:
        response = requests.get('http://localhost:5000/api/health', timeout=10)
        if response.status_code == 200:
            print("✅ Application is healthy")
            return True
        else:
            print(f"❌ Application returned status code: {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"❌ Health check failed: {e}")
        return False

if __name__ == "__main__":
    if not check_health():
        sys.exit(1)
EOF

chmod +x /home/jobmind/jobmind-app/health_check.py

# Add to crontab for monitoring
(crontab -l 2>/dev/null; echo "*/5 * * * * /home/jobmind/jobmind-app/health_check.py") | crontab -
```

## 🔒 Security Configuration

### Firewall Setup

```bash
# Configure UFW firewall
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### Application Security

```bash
# Set proper file permissions
sudo chown -R jobmind:jobmind /home/jobmind/jobmind-app
sudo chmod -R 755 /home/jobmind/jobmind-app
sudo chmod 600 /home/jobmind/jobmind-app/.env

# Create uploads directory with proper permissions
mkdir -p /home/jobmind/jobmind-app/uploads
sudo chown -R jobmind:www-data /home/jobmind/jobmind-app/uploads
sudo chmod -R 775 /home/jobmind/jobmind-app/uploads
```

## 📈 Performance Optimization

### Database Optimization

```sql
-- PostgreSQL performance tuning
-- Add to postgresql.conf

shared_buffers = 256MB
effective_cache_size = 1GB
maintenance_work_mem = 64MB
checkpoint_completion_target = 0.9
wal_buffers = 16MB
default_statistics_target = 100
random_page_cost = 1.1
effective_io_concurrency = 200
```

### Redis Optimization

```bash
# Add to /etc/redis/redis.conf
maxmemory 512mb
maxmemory-policy allkeys-lru
save 900 1
save 300 10
save 60 10000
```

## 🔄 Backup Strategy

### Database Backup

```bash
# Create backup script
cat > /home/jobmind/backup_db.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/home/jobmind/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="jobmind_db"
DB_USER="jobmind_user"

mkdir -p $BACKUP_DIR

# Create database backup
pg_dump -U $DB_USER -h localhost $DB_NAME | gzip > $BACKUP_DIR/db_backup_$DATE.sql.gz

# Keep only last 7 days of backups
find $BACKUP_DIR -name "db_backup_*.sql.gz" -mtime +7 -delete

echo "Database backup completed: db_backup_$DATE.sql.gz"
EOF

chmod +x /home/jobmind/backup_db.sh

# Schedule daily backups
(crontab -l 2>/dev/null; echo "0 2 * * * /home/jobmind/backup_db.sh") | crontab -
```

### File Backup

```bash
# Create file backup script
cat > /home/jobmind/backup_files.sh << 'EOF'
#!/bin/bash
BACKUP_DIR="/home/jobmind/backups"
DATE=$(date +%Y%m%d_%H%M%S)
APP_DIR="/home/jobmind/jobmind-app"

mkdir -p $BACKUP_DIR

# Backup uploads and configuration
tar -czf $BACKUP_DIR/files_backup_$DATE.tar.gz -C $APP_DIR uploads .env

# Keep only last 7 days of backups
find $BACKUP_DIR -name "files_backup_*.tar.gz" -mtime +7 -delete

echo "Files backup completed: files_backup_$DATE.tar.gz"
EOF

chmod +x /home/jobmind/backup_files.sh

# Schedule weekly file backups
(crontab -l 2>/dev/null; echo "0 3 * * 0 /home/jobmind/backup_files.sh") | crontab -
```

## 🚀 Deployment Automation

### Deployment Script

```bash
cat > /home/jobmind/deploy.sh << 'EOF'
#!/bin/bash
set -e

APP_DIR="/home/jobmind/jobmind-app"
BACKUP_DIR="/home/jobmind/backups"
DATE=$(date +%Y%m%d_%H%M%S)

echo "🚀 Starting deployment..."

# Create backup before deployment
echo "📦 Creating backup..."
tar -czf $BACKUP_DIR/pre_deploy_backup_$DATE.tar.gz -C $APP_DIR .

# Pull latest changes
echo "📥 Pulling latest changes..."
cd $APP_DIR
git pull origin main

# Install/update dependencies
echo "📦 Installing dependencies..."
source venv/bin/activate
pip install -r requirements.txt

# Run database migrations (if any)
echo "🗄️ Running database migrations..."
# python manage.py db upgrade

# Restart application
echo "🔄 Restarting application..."
pm2 reload jobmind-api

# Health check
echo "🏥 Running health check..."
sleep 10
if python health_check.py; then
    echo "✅ Deployment successful!"
else
    echo "❌ Deployment failed! Rolling back..."
    tar -xzf $BACKUP_DIR/pre_deploy_backup_$DATE.tar.gz -C $APP_DIR
    pm2 reload jobmind-api
    exit 1
fi

echo "🎉 Deployment completed successfully!"
EOF

chmod +x /home/jobmind/deploy.sh
```

## 📊 Monitoring Setup

### System Monitoring

```bash
# Install monitoring tools
sudo apt install htop iotop nethogs

# Create system monitoring script
cat > /home/jobmind/monitor.sh << 'EOF'
#!/bin/bash
echo "=== System Status ==="
echo "Date: $(date)"
echo "Uptime: $(uptime)"
echo "Memory Usage:"
free -h
echo "Disk Usage:"
df -h
echo "CPU Usage:"
top -bn1 | grep "Cpu(s)"
echo "Active Connections:"
netstat -an | grep :443 | wc -l
echo "PM2 Status:"
pm2 status
EOF

chmod +x /home/jobmind/monitor.sh
```

## 🔧 Troubleshooting

### Common Issues

1. **Application won't start**
   ```bash
   # Check logs
   pm2 logs jobmind-api
   
   # Check environment variables
   source /home/jobmind/jobmind-app/venv/bin/activate
   python -c "import os; print(os.environ.get('OPENAI_API_KEY', 'Not set'))"
   ```

2. **Database connection issues**
   ```bash
   # Test database connection
   psql -U jobmind_user -h localhost -d jobmind_db
   
   # Check PostgreSQL status
   sudo systemctl status postgresql
   ```

3. **SSL certificate issues**
   ```bash
   # Check certificate status
   sudo certbot certificates
   
   # Renew certificate
   sudo certbot renew --dry-run
   ```

4. **High memory usage**
   ```bash
   # Check memory usage
   pm2 monit
   
   # Restart application
   pm2 reload jobmind-api
   ```

### Log Analysis

```bash
# View application logs
pm2 logs jobmind-api --lines 100

# View Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log

# View system logs
sudo journalctl -u nginx -f
sudo journalctl -u postgresql -f
```

## 📞 Support

For deployment issues:
1. Check application logs: `pm2 logs jobmind-api`
2. Verify environment variables are set correctly
3. Ensure all services are running: `sudo systemctl status nginx postgresql redis-server`
4. Check firewall settings: `sudo ufw status`
5. Verify SSL certificates: `sudo certbot certificates`

---

**Deployment completed successfully! 🎉**

Your JobMind application should now be running at `https://yourdomain.com`

