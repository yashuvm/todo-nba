FROM node:alpine 

WORKDIR /app

COPY package*.json ./

RUN npm i pnpm -g  

RUN pnpm install 

COPY . .

RUN pnpm run build 

EXPOSE 8080 

CMD ["pnpm","run","dev"]