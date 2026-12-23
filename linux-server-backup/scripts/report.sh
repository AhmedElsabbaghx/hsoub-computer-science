#!/usr/bin/env bash
# Print a short health report: date, uptime, disk use of /, memory, top 5 processes by memory,
# and whether nginx is running.
set -euo pipefail

if [[ "$(uname -s)" != "Linux" ]]; then
  echo "Error: run this inside the Linux VM, not on the Mac." >&2
  exit 1
fi

echo "TODO: report.sh is not written yet" >&2
exit 1
