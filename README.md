# docker-node-demo

Projeto de exemplo Node.js com Express, configurado para rodar em ambiente Docker.

## 🚀 Como rodar localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/SaraVSSILVA/testeDockerNode.git
   cd testeDockerNode
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Execute localmente:**
   ```bash
   npm start
   ```
   Ou para desenvolvimento:
   ```bash
   npm run dev
   ```

## 🐳 Rodando com Docker

1. **Build da imagem:**
   ```bash
   docker build -f Dockerfile.dev -t docker-node-demo .
   ```

2. **Suba o container:**
   ```bash
   docker run -p 3000:3000 docker-node-demo
   ```

3. **Ou use o docker-compose:**
   ```bash
   docker-compose -f docker-compose.yml up
   ```

## 📦 Estrutura

- `index.js`: Código principal do servidor Express.
- `Dockerfile.dev`: Dockerfile para ambiente de desenvolvimento.
- `docker-compose.yml`: Orquestração de containers.
- `.dockerignore`: Arquivos/pastas ignorados pelo Docker.

## ✨ Sobre

Este projeto foi criado para estudos de Node.js + Docker.  
Sinta-se livre para usar, modificar e compartilhar!
