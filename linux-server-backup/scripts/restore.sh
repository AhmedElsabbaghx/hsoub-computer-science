#!/usr/bin/env bash
# Usage: restore.sh <archive.tar.gz> <target-folder>
#
# Puts the contents of the backed-up folder directly inside <target-folder>.
# The target must be missing or empty, so nothing is overwritten.
set -euo pipefail

if [[ $# -ne 2 ]]; then
  echo "Usage: $0 <archive.tar.gz> <target-folder>" >&2
  exit 1
fi
archive="$1"
target="$2"

if ! tar -tzf "$archive" > /dev/null 2>&1; then
  echo "Error: the archive is missing or damaged: $archive" >&2
  exit 1
fi
if [[ -e "$target" && ! -d "$target" ]]; then
  echo "Error: the target is not a folder: $target" >&2
  exit 1
fi
if [[ -d "$target" && -n "$(ls -A "$target")" ]]; then
  echo "Error: the target folder is not empty: $target" >&2
  exit 1
fi

mkdir -p "$target"
tar -xzf "$archive" -C "$target"
echo "Restored to $target"
