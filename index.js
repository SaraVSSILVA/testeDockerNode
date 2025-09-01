import express from 'express';
import { MongoClient } from 'mongodb';

const app = express();
const port = 3000;

// Middleware para processar JSON
app.use(express.json());

// URL de conexão com o MongoDB
const url = 'mongodb://mongo:27017';
const client = new MongoClient(url);
const dbName = 'mydatabase';

let db;

// Conecta ao banco de dados ao iniciar
async function connectToDb() {
  try {
    await client.connect();
    console.log('Conectado com sucesso ao servidor MongoDB');
    db = client.db(dbName);
  } catch (err) {
    console.error('Falha ao conectar ao banco de dados', err);
  }
}

// Inicia a conexão
connectToDb();

app.get('/', (req, res) => {
  res.send('Olá! A API está funcionando. Use /message para adicionar dados.');
});

app.post('/message', async (req, res) => {
  if (!db) {
    return res.status(500).send('Banco de dados não conectado.');
  }
  try {
    const result = await db.collection('messages').insertOne(req.body);
    res.status(201).json(result);
  } catch (err) {
    res.status(500).send('Erro ao salvar a mensagem.');
  }
});

app.listen(port, () => {
  console.log(`Aplicativo de exemplo rodando em http://localhost:${port}`);
});