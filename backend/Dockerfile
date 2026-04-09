FROM node:22-bullseye

WORKDIR /backend

COPY package*.json ./

RUN npm i -g @nestjs/cli
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start:prod"]
