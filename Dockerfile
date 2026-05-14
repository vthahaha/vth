FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]

FROM nginx:alpine
COPY --from=builder /app/build /usr/share/nginx/html
EXPOSE 80