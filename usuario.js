const mongoose = require('mongoose');

// 1. Conectar ao banco de dados (substitua pela sua URL do MongoDB)
mongoose.connect('mongodb://localhost:27017/ciarUsuario')
  .then(() => console.log('Conectado ao MongoDB!'))
  .catch(err => console.error('Erro ao conectar:', err));

const usuarioSchema = new mongoose.Schema({ 

  nome: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  senha: {
    type: String,
    required: true,
  },
}, {
  collection: 'usuario',
  versionKey: false,
});
 
// 3. Criar o Model baseado no Schema
const Usuario = mongoose.model('Usuario', usuarioSchema);

// 4. Função assíncrona para criar e salvar o usuário no banco
async function criarUsuario({ nome, email, senhaHash }) {
    const novoUsuario = await Usuario.create({
        nome,
        email,
        senha: senhaHash,
    });

    return {
        id: novoUsuario._id.toString(),
        nome: novoUsuario.nome,
        email: novoUsuario.email,
    };
}

module.exports = { criarUsuario };

