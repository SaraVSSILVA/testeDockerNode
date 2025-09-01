# Usa uma imagem base oficial do Node.js
# 'alpine' é uma versão leve do Linux, ideal para containers
FROM node:18-alpine

# Define o diretório de trabalho dentro do container
WORKDIR /usr/src/app

# Copia os arquivos package.json e package-lock.json para o diretório de trabalho
# para que as dependências possam ser instaladas
COPY package*.json ./

# Instala as dependências do projeto
RUN npm install

# Copia o restante do código da aplicação para o container
COPY . .

# Expõe a porta que o aplicativo usará
EXPOSE 3000

# Comando para iniciar a aplicação quando o container for executado
CMD [ "node", "index.js" ]