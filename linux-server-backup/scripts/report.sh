#!/usr/bin/env bash
# Print a short health report: date, uptime, disk, memory, top processes, and nginx.
set -euo pipefail

if [[ "$(uname -s)" != "Linux" ]]; then
  echo "Error: run this inside the Linux VM, not on the Mac." >&2
  exit 1
fi

echo "== Server report: $(hostname), $(date '+%Y-%m-%d %H:%M') =="
echo "Kernel: $(uname -r)"
uptime -p

echo
echo "-- Disk --"
df -h /

echo
echo "-- Memory --"
free -h

echo
echo "-- Top 5 processes by memory --"
# The first six lines are the header and five processes; awk reads to the end, so ps is not cut off.
ps -eo pid,user,%mem,%cpu,comm --sort=-%mem | awk 'NR <= 6'

echo
echo "-- nginx --"
if systemctl is-active --quiet nginx; then
  echo "running"
else
  echo "NOT running"
fi
