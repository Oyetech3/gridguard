#!/usr/bin/env bash
# Run this ON the Oracle Cloud VM (Ubuntu), after SSHing in, to get the
# relay running permanently with real HTTPS/WSS via Caddy + Let's Encrypt.
#
# Before running: edit DUCKDNS_DOMAIN and REPO_URL below, and make sure
# you've already pointed that DuckDNS domain at this VM's public IP
# (see server/README.md for the DuckDNS steps).
#
# Usage:
#   chmod +x setup.sh
#   ./setup.sh

set -e

DUCKDNS_DOMAIN="your-name.duckdns.org"   # <-- edit this
REPO_URL="https://github.com/you/gridguard-iot.git"  # <-- edit this
NEXT_API_URL="https://your-app.vercel.app"  # <-- edit this, no trailing slash

echo "== Installing Node.js =="
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs git

echo "== Installing Caddy =="
sudo apt-get install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt-get update
sudo apt-get install -y caddy

echo "== Opening firewall ports (ufw) =="
sudo ufw allow 80/tcp || true
sudo ufw allow 443/tcp || true

echo "== Opening iptables (Oracle's Ubuntu images block by default even with ufw) =="
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 80 -j ACCEPT
sudo iptables -I INPUT 6 -m state --state NEW -p tcp --dport 443 -j ACCEPT
sudo netfilter-persistent save || sudo apt-get install -y iptables-persistent

echo "== Cloning the repo =="
cd ~
git clone "$REPO_URL" gridguard || (cd gridguard && git pull)
cd gridguard/server
npm install

echo "== Writing server/.env =="
cat > .env <<EOF
PORT=8080
NEXT_API_URL=$NEXT_API_URL
EOF

echo "== Installing systemd service =="
sudo cp deploy/gridguard-relay.service /etc/systemd/system/gridguard-relay.service
sudo systemctl daemon-reload
sudo systemctl enable gridguard-relay
sudo systemctl restart gridguard-relay

echo "== Writing Caddyfile =="
sed "s/your-name.duckdns.org/$DUCKDNS_DOMAIN/" deploy/Caddyfile | sudo tee /etc/caddy/Caddyfile
sudo systemctl restart caddy

echo "== Done =="
echo "Relay should be live at: wss://$DUCKDNS_DOMAIN"
echo "Check status with: sudo systemctl status gridguard-relay"
echo "Check logs with:   sudo journalctl -u gridguard-relay -f"
