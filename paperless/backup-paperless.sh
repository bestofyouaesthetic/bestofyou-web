#!/bin/bash
set -e

DATE=$(date +%F)
BACKUP_DIR=paperless_backups
mkdir -p "$BACKUP_DIR"

backup_volume() {
  local VOLUME_NAME=$1
  local FILE_NAME=$2
  docker run --rm \
    -v "${VOLUME_NAME}":/volume \
    -v "$PWD/$BACKUP_DIR":/backup \
    alpine \
    tar czf "/backup/${FILE_NAME}_${DATE}.tar.gz" -C /volume .
  echo "✅ Backed up $VOLUME_NAME → $FILE_NAME_${DATE}.tar.gz"
}

backup_volume data       paperless_data
backup_volume media      paperless_media
backup_volume pgdata     paperless_postgres
backup_volume redisdata  paperless_redis
backup_volume export     paperless_export
backup_volume consume    paperless_consume