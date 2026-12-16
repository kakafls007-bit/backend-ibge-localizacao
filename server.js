// API que relaciona a localização do usuário com os dados do IBGE
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORTA = process.env.PORT || 3000;
const ARQUIVO = path.join(__dirname, 'registros.json'); // persistência em arquivo

app.use(cors());
app.use(express.json());

const ler = () => (fs.existsSync(ARQUIVO) ? JSON.parse(fs.readFileSync(ARQUIVO, 'utf8')) : []);
const gravar = (dados) => fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 2));

// GET: lista os registros, do mais novo para o mais antigo
app.get('/registros', (req, res) => res.json(ler().reverse()));

// POST: valida e salva um novo registro
app.post('/registros', (req, res) => {
  const { latitude, longitude, municipioId, municipio, uf, populacao, anoPopulacao } = req.body || {};
  const numerosOk = [latitude, longitude, municipioId, populacao].every(Number.isFinite);
  if (!numerosOk || !municipio || !uf) {
    return res.status(400).json({ erro: 'Dados incompletos ou inválidos' });
  }
  const registros = ler();
  const novo = {
    id: Date.now(), latitude, longitude, municipioId, municipio, uf,
    populacao, anoPopulacao, criadoEm: new Date().toISOString(),
  };
  gravar([...registros, novo]);
  res.status(201).json(novo);
});

app.listen(PORTA, () => console.log(`Backend rodando na porta ${PORTA}`));
