FROM node:24-alpine

# Set direktori kerja
WORKDIR /app

# Instal dependensi sistem (Chromium & library grafis) yang dibutuhkan 
# oleh whatsapp-web.js / Puppeteer agar bisa berjalan di Alpine Linux
RUN apk add --no-cache \
    chromium \
    nss \
    freetype \
    harfbuzz \
    ca-certificates \
    ttf-freefont

# Memberi tahu Puppeteer untuk menggunakan Chromium bawaan Alpine
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true \
    PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser

# Ekspos port default microservice
EXPOSE 3000

# Untuk tahap development awal ini, kita tahan container agar tidak mati
# (karena kita belum menulis kode Node.js apa pun)
CMD ["tail", "-f", "/dev/null"]
