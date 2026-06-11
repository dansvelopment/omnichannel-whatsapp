#!/bin/bash

# Pastikan container berjalan
echo "Menjalankan load test menggunakan image k6 resmi via Docker..."
docker run --rm -i \
  --net omnichannel-whatsapp_omnichannel-net \
  --add-host=host.docker.internal:host-gateway \
  grafana/k6 run - < tests/load/api-health.js
