#!/usr/bin/env bash
# Checks backup.sh and restore.sh in a temporary folder. Touches nothing else.
set -uo pipefail
SCRIPTS="$(cd "$(dirname "$0")/../scripts" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
failed=0

check() { # check "name" command...
  local name="$1"; shift
  if "$@"; then echo "ok    $name"; else echo "FAIL  $name"; failed=1; fi
}
backup()  { bash "$SCRIPTS/backup.sh"  "$@" 2>/dev/null; }
restore() { bash "$SCRIPTS/restore.sh" "$@" >/dev/null 2>&1; }
count()   { find "$TMP/$1" -name 'backup-*.tar.gz' 2>/dev/null | wc -l | tr -d ' '; }

mkdir -p "$TMP/my site/sub"
echo hello > "$TMP/my site/index.html"
echo secret > "$TMP/my site/sub/.hidden"

archive="$(backup "$TMP/my site" "$TMP/backups")"
status=$?
check "backup succeeds"                       test "$status" -eq 0
check "backup prints the archive path"        test -f "$archive"
check "one line in backup.log"                test "$(cat "$TMP/backups/backup.log" 2>/dev/null | wc -l | tr -d ' ')" = 1

restore "$archive" "$TMP/restored"
check "restore succeeds"                      test "$?" -eq 0
check "restored files are the same"           diff -r "$TMP/my site" "$TMP/restored"

if [[ -f "$archive" ]]; then
  restore "$archive" "$TMP/restored"
  check "restore refuses a folder with files" test "$?" -eq 1
  echo broken > "$TMP/broken.tar.gz"
  restore "$TMP/broken.tar.gz" "$TMP/restored2"
  check "restore refuses a damaged archive"   test "$?" -eq 1
  backup "$TMP/nothing-here" "$TMP/backups2" >/dev/null
  status=$?
  check "a missing source gives exit code 1"  test "$status" -eq 1
  check "a missing source makes no archive"   test "$(count backups2)" = 0

  mkdir "$TMP/old"
  for day in 1 2 3 4; do touch -t "2026010${day}0000" "$TMP/old/backup-2026010${day}-000000.tar.gz"; done
  echo keep > "$TMP/old/notes.txt"
  backup "$TMP/my site" "$TMP/old" 2 >/dev/null
  check "keeps only the newest 2"             test "$(count old)" = 2
  check "the newest old one is still there"   test -f "$TMP/old/backup-20260104-000000.tar.gz"
  check "other files are not deleted"         test -f "$TMP/old/notes.txt"
fi

if [[ $failed -eq 0 ]]; then echo "All checks passed."; else echo "Some checks failed."; fi
exit "$failed"
