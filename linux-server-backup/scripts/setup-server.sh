#!/usr/bin/env bash
# Prepare a practice server. Safe to run twice.
set -euo pipefail

if [[ "$(uname -s)" != "Linux" ]]; then
  echo "Error: run this inside the Linux VM, not on the Mac." >&2
  exit 1
fi
if [[ "$EUID" -ne 0 ]]; then
  echo "Error: run it with sudo." >&2
  exit 1
fi

PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SITE_DIR=/var/www/practice
BACKUP_DIR=/var/backups/practice
SITE_GROUP=webteam
SITE_USER=deploy

echo "== User and group =="
getent group "$SITE_GROUP" > /dev/null || groupadd "$SITE_GROUP"
id "$SITE_USER" > /dev/null 2>&1 || useradd --create-home --shell /bin/bash --gid "$SITE_GROUP" "$SITE_USER"

echo "== Packages =="
apt-get update
apt-get install -y nginx cron

echo "== Site =="
# Owner: everything. Group and others: read and enter (nginx reads the files as www-data).
install -d -o "$SITE_USER" -g "$SITE_GROUP" -m 755 "$SITE_DIR"
install -o "$SITE_USER" -g "$SITE_GROUP" -m 644 "$PROJECT_DIR"/sample-site/* "$SITE_DIR/"

cat > /etc/nginx/sites-available/practice <<CONF
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    root $SITE_DIR;
    index index.html;

    location / {
        try_files \$uri \$uri/ =404;
    }
}
CONF
ln -sfn /etc/nginx/sites-available/practice /etc/nginx/sites-enabled/practice
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl enable --now nginx
systemctl reload nginx

echo "== Daily backup at 3:00 =="
install -d -m 750 "$BACKUP_DIR"
install -m 755 "$PROJECT_DIR/scripts/backup.sh" /usr/local/sbin/practice-backup
cat > /etc/cron.d/practice-backup <<CRON
0 3 * * * root /usr/local/sbin/practice-backup $SITE_DIR $BACKUP_DIR 7 > /dev/null
CRON
chmod 644 /etc/cron.d/practice-backup

echo "Done. Open http://$(hostname -I | awk '{print $1}')/"
