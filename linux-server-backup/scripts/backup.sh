#!/usr/bin/env bash
# Usage: backup.sh <source-folder> <backup-folder> [how-many-to-keep]
#
# - Creates <backup-folder>/backup-YYYYmmdd-HHMMSS.tar.gz (create the folder if missing)
# - Prints ONLY the path of the new archive on stdout; messages go to stderr
# - Adds one line per run to <backup-folder>/backup.log
# - Keeps the newest N archives (default 5) and deletes older ones, only files named backup-*.tar.gz
# - If the source folder does not exist: message on stderr, exit code 1, no archive
set -euo pipefail

echo "TODO: backup.sh is not written yet" >&2
exit 1
