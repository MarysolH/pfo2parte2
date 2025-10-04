# Imagen base
FROM node:20

# Directorio de trabajo
WORKDIR /usr/src/app

# Copiamos package.json
COPY package*.json ./

# Instalamos dependencias (aunque no hay externas)
RUN npm install

# Copiamos el resto del proyecto
COPY . .

# Comando por defecto
CMD ["node", "index.js"]