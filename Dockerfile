FROM node:22

ENV MONGO_DB_USERNAME=admin \
    MONGO_DB_PWD=qwerty

WORKDIR /docker_app

COPY . /docker_app

RUN npm install

EXPOSE 5050

CMD ["node", "server.js"]