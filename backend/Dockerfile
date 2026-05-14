FROM node:18-alpine

WORKDIR /app

RUN apk add --no-cache python3 make g++

COPY package.json package-lock.json ./

RUN npm install

RUN apk del python3 make g++

COPY . .

EXPOSE 5000

CMD [ "npm", "run", "dev" ]
