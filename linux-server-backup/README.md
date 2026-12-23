# linux-server-backup

Practice project for the "Operating Systems and Linux" track: Bash scripts that set up a small
Linux web server, back its site up, restore it, and report on its health.

**Status:** scripts written; backup and restore tested, server setup and report not run on the VM yet.

## Files
- `scripts/setup-server.sh` – users, permissions, packages, nginx. Runs only inside the Linux VM.
- `scripts/backup.sh`, `scripts/restore.sh` – archive a folder and bring it back.
- `scripts/report.sh` – disk, memory and process report. Runs only on Linux.
- `sample-site/` – the page the server shows.
- `test/test-backup.sh` – checks backup and restore in a temporary folder; works on macOS too.

## How to run
The server is an Ubuntu Server (ARM64) virtual machine in UTM. `setup-server.sh` is for that VM only.

```bash
bash test/test-backup.sh              # any machine
sudo bash scripts/setup-server.sh     # inside the VM
bash scripts/report.sh                # inside the VM
```

`setup-server.sh` also schedules a daily backup at 3:00 and keeps the newest seven.
