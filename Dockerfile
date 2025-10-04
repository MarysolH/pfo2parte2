# Imagen base de Node.js
FROM node:20

# Directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiamos package.json
COPY package*.json ./

# Instalamos dependencias 
RUN npm install

# Copiamos todo el proyecto al contenedor
COPY . .

# Puerto que expone la app
EXPOSE 8080

# Comando para ejecutar la aplicación
CMD ["npm", "start"]