#!/bin/bash

if [ -z "$1" ]; then
  echo "Usage: ./scripts/restore-db.sh backups/filename.sql"
  exit 1
fi

BACKUP_FILE=$1

docker exec -i onzet_mariadb mysql -u root -ppassword onzet < "$BACKUP_FILE"

echo "Database restored from: $BACKUP_FILE"