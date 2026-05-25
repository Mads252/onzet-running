#!/bin/bash

DATE=$(date +"%Y-%m-%d_%H-%M-%S")
BACKUP_FILE="backups/onzet_$DATE.sql"

mkdir -p backups

docker exec onzet_mariadb mysqldump -u root -ppassword onzet > "$BACKUP_FILE"

echo "Backup created: $BACKUP_FILE"