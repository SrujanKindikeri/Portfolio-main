#!/bin/bash
##############################################################
# EC2 deploy script
# Run on your EC2 instance after cloning the repo:
#   chmod +x deploy-ec2.sh && ./deploy-ec2.sh
##############################################################

set -e

echo "==> Installing Node.js (if needed)..."
if ! command -v node &>/dev/null; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
  sudo apt-get install -y nodejs
fi

echo "==> Installing dependencies..."
npm ci

echo "==> Building..."
npm run build

echo "==> Copying dist to /var/www/portfolio..."
sudo mkdir -p /var/www/portfolio
sudo cp -r dist /var/www/portfolio/dist

echo "==> Installing Nginx (if needed)..."
if ! command -v nginx &>/dev/null; then
  sudo apt-get install -y nginx
fi

echo "==> Copying Nginx config..."
sudo cp nginx.conf /etc/nginx/sites-available/portfolio
sudo ln -sf /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/portfolio

# Remove default nginx site if present
sudo rm -f /etc/nginx/sites-enabled/default

echo "==> Testing Nginx config..."
sudo nginx -t

echo "==> Reloading Nginx..."
sudo systemctl reload nginx

echo ""
echo "✅ Deployed! Your portfolio is live on port 80."
echo "   Open: http://$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)"
