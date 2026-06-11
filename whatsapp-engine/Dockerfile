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

# Salin package.json dan instal dependensi di dalam Docker saat proses build
COPY package*.json ./
RUN npm install

# Salin sisa source code ke dalam container
COPY . .

# Ekspos port default microservice
EXPOSE 3000

# Jalankan aplikasi microservice Node.js
CMD ["npm", "start"]
