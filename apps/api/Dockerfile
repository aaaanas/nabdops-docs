FROM node:20-alpine

WORKDIR /workspace

COPY package*.json ./
COPY tsconfig.base.json ./
COPY apps/api/package.json apps/api/package.json

RUN npm install

COPY apps/api apps/api

EXPOSE 4000

CMD ["npm", "run", "dev:api"]
