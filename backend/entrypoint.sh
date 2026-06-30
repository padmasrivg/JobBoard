#!/bin/sh
set -e

# Simple wait-for-db loop (optional)
if [ "$USE_SQLITE" != "True" ]; then
  echo "Waiting for database..."
  RETRIES=10
  until python manage.py showmigrations > /dev/null 2>&1 || [ $RETRIES -le 0 ]; do
    sleep 1
    RETRIES=$((RETRIES-1))
  done
fi

# Run migrations and collect static files
python manage.py migrate --noinput
python manage.py collectstatic --noinput

# Start Gunicorn
exec gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 3
