FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ENV APP_ENV=docker
EXPOSE 3000
CMD ["node", "server.js"]