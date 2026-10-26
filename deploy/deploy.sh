#!/bin/bash
set -e

APP_DIR="/var/www/elitemrcog"

echo "Starting Deployment..."

# 0. Automatic Safety Backups
if [ -f "$APP_DIR/elitemrcog_backend/db.sqlite3" ]; then
    echo "Creating safety backup of database..."
    cp "$APP_DIR/elitemrcog_backend/db.sqlite3" "$APP_DIR/elitemrcog_backend/db_backup_$(date +%Y%m%d_%H%M%S).sqlite3"
fi
if [ -f "$APP_DIR/elitemrcog_backend/.env" ]; then
    echo "Preserving server backend .env..."
    cp "$APP_DIR/elitemrcog_backend/.env" "/tmp/elitemrcog_backend_env_active"
fi
if [ -f "$APP_DIR/elitemrcog_frontend/.env" ]; then
    echo "Preserving server frontend .env..."
    cp "$APP_DIR/elitemrcog_frontend/.env" "/tmp/elitemrcog_frontend_env_active"
fi

# 1. Pull Latest Code
cd $APP_DIR
git fetch origin main
git reset --hard origin/main

# Ensure server's original .env files are always preserved and never replaced
if [ -f "/tmp/elitemrcog_backend_env_active" ]; then
    cp "/tmp/elitemrcog_backend_env_active" "$APP_DIR/elitemrcog_backend/.env"
fi
if [ -f "/tmp/elitemrcog_frontend_env_active" ]; then
    cp "/tmp/elitemrcog_frontend_env_active" "$APP_DIR/elitemrcog_frontend/.env"
fi

# 2. Build Frontend
echo "Building Frontend..."
cd $APP_DIR/elitemrcog_frontend
npm install
npm run build

# 3. Setup Backend
echo "Setting up Backend..."
cd $APP_DIR/elitemrcog_backend
if [ ! -d "../elitemrcog_backend_env" ]; then
    echo "Creating Python virtual environment..."
    python3 -m venv ../elitemrcog_backend_env
fi
. ../elitemrcog_backend_env/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py collectstatic --noinput

# 4. Restart Services
echo "Restarting Services..."
sudo cp $APP_DIR/deploy/gunicorn.service /etc/systemd/system/gunicorn.service
sudo cp $APP_DIR/deploy/nginx.conf /etc/nginx/sites-available/elitemrcog
sudo ln -sf /etc/nginx/sites-available/elitemrcog /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo systemctl daemon-reload
echo "Testing Nginx Configuration..."
sudo nginx -t
sudo systemctl restart gunicorn
sudo systemctl restart nginx

echo "Deployment Successful!"
