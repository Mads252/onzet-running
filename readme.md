# Onzet Running

[![Pipeline Status](https://gitlab.com/dev-env-exam/onzet_run_cicd/badges/main/pipeline.svg)](https://gitlab.com/dev-env-exam/onzet_run_cicd/-/pipelines)
[![Coverage](https://gitlab.com/dev-env-exam/onzet_run_cicd/badges/main/coverage.svg)](https://gitlab.com/dev-env-exam/onzet_run_cicd/-/pipelines)

Onzet Running er en social løbeapp under aktiv udvikling. Systemet består af en React Native-frontend, en Node.js/Express-backend og en MariaDB-database — alle containeriseret med Docker og deployet til en VPS via en fuldt automatiseret CI/CD-pipeline på GitLab.

**Deployment URL:** http://139.162.162.122

## Stack

- **Frontend:** React Native (Expo)
- **Backend:** Node.js / Express
- **Database:** MariaDB
- **Webserver:** Nginx (reverse proxy)
- **CI/CD:** GitLab CI/CD
- **Containerisering:** Docker / Docker Compose

## Kom i gang

Start hele stacken med én kommando:

```bash
docker compose up -d
```

## CI/CD Pipeline

Pipelinen kører automatisk ved hvert push og består af 4 stages:

| Stage | Indhold |
|---|---|
| Static | YAMLlint, ESLint, Prettier, npm audit, code coverage |
| Security | Dependency scanning (backend + frontend) med artifact lagring |
| Dynamic | Docker image bygning, integrationstests, push til registry |
| Deploy | SSH-deploy til VPS (kun ved merge til main) |

## GitLab CI/CD Variables

Følgende variabler skal sættes op i GitLab Settings → CI/CD → Variables:

```
DEPLOY_HOST=139.162.162.122
DEPLOY_USER=<vps-bruger>
DEPLOY_PATH=<sti til projekt på vps>
SSH_PRIVATE_KEY=<privat SSH-nøgle som File-variabel>
```

## Backup & Restore

Opret backup af databasen:

```bash
./scripts/backup-db.sh
```

Gendan database fra backup:

```bash
./scripts/restore-db.sh backups/filnavn.sql
```

