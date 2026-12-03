# ProjetoBDA

node index.js

npm install mongoose dotenv

//criar um container mongoDB

docker run -d --name mongodb-projetobda \
  -p 127.0.0.1:27017:27017 \
  -v mongodb-projetobda-dados:/data/db \
  mongo:8.0

  //iniciar mongodb

  docker start mongodb-projetobda

  //O mapeamento da porta permite que seu Node acesse o MongoDB no Codespace. MongoDB Docs

  //Teste o servidor antes de rodar o CRUD:
  docker exec mongodb-projetobda mongosh --quiet --eval 'db.runCommand({ ping: 1 })'

 // Quando aparecer { ok: 1 }, salve esta linha no .env:
MONGODB_URI=mongodb://127.0.0.1:27017/crud_produtos

//CRUD

Agora a mensagem “Conectado ao MongoDB!” deve aparecer imediatamente antes do menu, pois ela só é impressa depois de await conectarBanco().
1. Escolha 1, cadastre um produto e copie o ID exibido.
2. Escolha 6, rode node index.js novamente e escolha 3. Cole o ID para confirmar que o produto continuou salvo.
3. Escolha 5 e cole o mesmo ID. Consulte de novo pela opção 3 e confira se aparece “Produto não encontrado.”