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

SITE_DIR=/var/www/practice
SITE_GROUP=webteam
SITE_USER=deploy

# TODO: create the group SITE_GROUP and the user SITE_USER (skip if they exist)
# TODO: create SITE_DIR, owned by SITE_USER:SITE_GROUP.
#              Owner: everything. Group: read and enter. Others: read and enter (nginx needs it).
# TODO: install nginx with apt, then enable and start it with systemctl
# TODO: copy sample-site into SITE_DIR and point nginx at it

echo "TODO: setup-server.sh is not written yet" >&2
exit 1
