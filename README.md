# Onzet Running

[![Pipeline Status](https://gitlab.com/dev-env-exam/onzet_run_cicd/badges/main/pipeline.svg)](https://gitlab.com/dev-env-exam/onzet_run_cicd/-/pipelines)
[![Coverage](https://gitlab.com/dev-env-exam/onzet_run_cicd/badges/main/coverage.svg)](https://gitlab.com/dev-env-exam/onzet_run_cicd/-/pipelines)

Example setup for deploy variables

##Gitlab ci/cd values

DEPLOY_HOST=123.123.123.12
DEPLOY_USER=John
DEPLOY_PATH=/home/john/onzet_run_cicd

##Backups & Restore

###Backup

Skriv denne kommando for at skabe et backup af databasen.
$ ./scripts/backup-db.sh

### Restore

skriv denne kommando for at restore databasen
./scripts/backup-db.sh
