FROM node:20

WORKDIR /gateway
COPY . .

RUN npm install 

EXPOSE 8000
CMD ["node", "index.js"]
