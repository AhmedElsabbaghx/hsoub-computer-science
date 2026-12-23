#!/usr/bin/env bash
# Usage: restore.sh <archive.tar.gz> <target-folder>
#
# - Puts the CONTENTS of the backed-up folder directly inside <target-folder>
# - Refuses (exit code 1) if the archive is missing or damaged
# - Refuses (exit code 1) if the target folder exists and is not empty
set -euo pipefail

echo "TODO: restore.sh is not written yet" >&2
exit 1
