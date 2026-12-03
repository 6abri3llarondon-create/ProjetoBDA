const mongoose = require('mongoose');

//Schema define os campos do produto
const produtoSchema = new mongoose.Schema({ 

  nome: {
    type: String,
    required: true,
    trim: true,
  },
  preco: {
    type: Number,
    required: true,
    min: 0,
  },
  descricao: {
    type: String,
    default: null,
  },
}, {
  collection: 'produtos',
  versionKey: false,
});

//Dá acesso a coleção produtos
const Produto = mongoose.model('Produto', produtoSchema);

async function createProduto(nome, preco, descricao) {
  return Produto.create({ nome, preco, descricao });

}

async function consultarProdutos() {
    return Produto.findById(id).exect();
}

 async function consultarCodProdutos(id){
    return Produto.findById(id).exec();
 }
 
async function atualizarProduto(id, nome, preco, descricao) {
  const produto = await consultarCodProdutos(id);
  if (!produto) return null;

  produto.nome = nome;
  produto.preco = preco;
  produto.descricao = descricao;

  return produto.save();
}

async function deletarProduto(id) {
    const produto = await consultarCodProdutos(id);
    if(!produto) return false;

    const resultado = await produto.deleteOne
    return resultado.deletedCount === 1;
}

module.exports = {
  Produto,
  createProduto,
  consultarProdutos,
  consultarCodProdutos,
  atualizarProduto,
  deletarProduto,
};