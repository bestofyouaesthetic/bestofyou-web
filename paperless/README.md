# 🧾 Paperless-ngx Setup with Docker Volumes and Backup

## 📁 Folder Structure (Recommended)

```text
paperless/
├── docker-compose.yml       # Full stack: Postgres, Redis, Paperless
├── stack.env                # Secrets and config (not committed)
├── backup-paperless.sh      # Backup script
├── paperless_backups/       # Archive folder for backups
```

---

## 🚀 How to Run Paperless Locally

1. Make sure you have Docker Desktop installed
2. Create a `.env` file named `stack.env` (see below for example)
3. Run:

```bash
docker compose --env-file stack.env up -d
```

4. Open Paperless at: [http://localhost:8010](http://localhost:8010)

---

## 🔐 Sample `stack.env`

```env
PAPERLESS_ADMIN_USER=admin
PAPERLESS_ADMIN_PASSWORD=changeme
PAPERLESS_TIME_ZONE=Europe/Berlin
PAPERLESS_SECRET_KEY=generate-a-secure-random-string
PAPERLESS_URL=http://localhost:8010
PAPERLESS_CONSUMPTION_DIR=/usr/src/paperless/consume
PAPERLESS_EXPORT_DIR=/usr/src/paperless/export
```

---

## 💾 How to Back Up All Paperless Data

Run the following script (included as `backup-paperless.sh`):

```bash
bash backup-paperless.sh
```

It will create `.tar.gz` files inside `paperless_backups/` for each named volume:
- `data`, `media`, `pgdata`, `redisdata`, `export`, `consume`

---

## 🔁 How to Restore on Another Machine

1. Make sure Docker is installed
2. Clone your project repo
3. Run:

```bash
docker volume create data
docker volume create media
docker volume create pgdata
docker volume create redisdata
docker volume create export
docker volume create consume
```

4. Extract each backup into its volume, for example:

```bash
docker run --rm \
  -v data:/volume \
  -v "$PWD/paperless_backups":/backup \
  alpine \
  tar xzf /backup/paperless_data_2025-06-22.tar.gz -C /volume
```

Repeat for each volume (`media`, `pgdata`, etc.)

5. Start Paperless again:

```bash
docker compose --env-file stack.env up -d
```

---

## 🧠 Notes

- No need to configure Docker Desktop file sharing
- All volumes are managed by Docker for simplicity
- Backups are portable and restorable