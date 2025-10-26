#!/bin/sh
set -e

DB=/data/app.db

# create data dir if needed
mkdir -p /data

# create database file and apply schema if missing
if [ ! -f "$DB" ]; then
  echo "Initializing sqlite database..."
  sqlite3 "$DB" < /docker-entrypoint-initdb.d/init.sql
else
  echo "Database already exists"
fi

# keep container alive so it acts as the "db" container that owns the volume
# you can change this to run a small service if you prefer
tail -f /dev/null
