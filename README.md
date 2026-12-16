# Backend IBGE + Localização

API em Node.js + Express que salva a localização do usuário junto com os dados do município (IBGE).

## Executar
1. `npm install`
2. `npm start` (porta 3000)

## Rotas
- `POST /registros`: salva um registro. Corpo JSON: `latitude`, `longitude`, `municipioId`, `municipio`, `uf`, `populacao`, `anoPopulacao`. Responde 201, ou 400 se faltar dado.
- `GET /registros`: lista os registros salvos.

## Persistência
Os dados ficam em `registros.json`, criado no primeiro POST. É uma solução simples, adequada a um projeto acadêmico.

## Estrutura
- `server.js`: servidor Express, validação e as rotas POST e GET
- `package.json`: dependências e o comando `npm start`
- `registros.json`: dados salvos (criado automaticamente, fora do Git)

## Configuração
Não precisa de variáveis de ambiente. Para mudar a porta, defina `PORT`.
