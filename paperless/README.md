# 🧾 Paperless-ngx Setup with Docker & Portainer

## 📁 Folder Structure (Recommended)

```text
paperless/
├── docker-compose.yml       # Full stack: Postgres, Redis, Paperless
├── stack.env                # Secrets and config (not committed)
├── backup-paperless.sh      # Backup script
├── paperless_backups/       # Archive folder for backups
```

---

## 🚀 Option 1: Run Paperless with Docker CLI

1. Make sure you have **Docker Desktop** installed
2. Create a `.env` file named `stack.env` (see below for example)
3. Run:

```bash
docker compose --env-file stack.env up -d
```

4. Open Paperless at: [http://localhost:8010](http://localhost:8010)

---

## 🚀 Option 2: Run Paperless via Portainer.io

1. Go to [https://localhost:9443](https://localhost:9443) (your Portainer instance)
2. Log in and go to **Stacks** → **Add Stack**
3. Name the stack (e.g. `paperless`)
4. Paste the contents of your `docker-compose.yml` into the web editor
5. Upload your `stack.env` using **"Load variables from .env file"**
6. Deploy the stack and wait for containers to start
7. Visit [http://localhost:8010](http://localhost:8010) to use Paperless

---

### 🐳 How to Run Portainer Locally (if not already installed)

```bash
docker volume create portainer_data

docker run -d \
  -p 8000:8000 -p 9443:9443 \
  --name portainer \
  --restart=always \
  -v /var/run/docker.sock:/var/run/docker.sock \
  -v portainer_data:/data \
  portainer/portainer-ce:latest
```

Then visit [https://localhost:9443](https://localhost:9443) to complete the setup.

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

It will create `.tar.gz` files inside `paperless_backups/` for each volume:
- `data`, `media`, `pgdata`, `redisdata`, `export`, `consume`

---

## 🔁 How to Restore on Another Machine

1. Make sure Docker is installed
2. Clone your project repo and ensure `paperless_backups/` contains the latest backup
3. Create the Docker volumes:

```bash
docker volume create data
docker volume create media
docker volume create pgdata
docker volume create redisdata
docker volume create export
docker volume create consume
```

4. Restore each backup file, for example:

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

- Volumes are Docker-managed for simplicity
- No manual file sharing setup needed in Docker Desktop
- Works on both Docker CLI and Portainer.io
- Weekly backups recommended for safety


## social media
### Using dedicated email addresses from our ionos account.
- https://www.instagram.com/bestofyou_aesthetic/ (email: info@bestofyou-aesthetic.de)
- https://www.facebook.com/profile.php?id=61577662781613 (email: info+facebook@bestofyou-aesthetic.de) The fb account is still personal (called. Bestofyou Mokhtar Al-Shubei) but a dedicated page will be created for the praxis
- https://www.tiktok.com/@bestofyou_aesthetic (email: info+tiktok@bestofyou-aesthetic.de) There is also a ticktok business account
