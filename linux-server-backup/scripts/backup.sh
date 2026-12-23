#!/usr/bin/env bash
# Usage: backup.sh <source-folder> <backup-folder> [how-many-to-keep]
#
# - Creates <backup-folder>/backup-YYYYmmdd-HHMMSS.tar.gz
# - Prints ONLY the path of the new archive on stdout; messages go to stderr
# - Adds one line per run to <backup-folder>/backup.log
# - Keeps the newest archives (default 5) and deletes older ones, only files named backup-*.tar.gz
set -euo pipefail

if [[ $# -lt 2 ]]; then
  echo "Usage: $0 <source-folder> <backup-folder> [how-many-to-keep]" >&2
  exit 1
fi
source_dir="$1"
backup_dir="$2"
keep="${3:-5}"

if [[ ! -d "$source_dir" ]]; then
  echo "Error: source folder not found: $source_dir" >&2
  exit 1
fi
if [[ ! "$keep" =~ ^[1-9][0-9]*$ ]]; then
  echo "Error: the number to keep must be 1 or more." >&2
  exit 1
fi

mkdir -p "$backup_dir"
archive="$backup_dir/backup-$(date +%Y%m%d-%H%M%S).tar.gz"

# A half-written archive never gets the final name.
partial="$archive.partial"
trap 'rm -f "$partial"' EXIT
tar -czf "$partial" -C "$source_dir" .
mv "$partial" "$archive"

echo "$(date '+%Y-%m-%d %H:%M:%S') $(basename "$archive") $(wc -c < "$archive" | tr -d ' ') bytes" >> "$backup_dir/backup.log"

# The names contain the date, so the glob is already sorted from oldest to newest.
archives=("$backup_dir"/backup-*.tar.gz)
for ((i = 0; i < ${#archives[@]} - keep; i++)); do
  rm -- "${archives[i]}"
  echo "Deleted old backup: ${archives[i]}" >&2
done

echo "$archive"
