const readline = require('node:readline/promises');
const { stdin: input, stdout: output } = require('node:process');
const { conectarBanco, fecharBanco } = require('./db');

const {
  createProduto,
  consultarProdutos,
  consultarCodProdutos,
  atualizarProduto,
  deletarProduto,
} = require('./produto');

const menu = `
1. Criar produto
2. Consultar produtos
3. Consultar produto por ID
4. Atualizar produto
5. Deletar produto
6. Sair
Opção: `;

async function lerId(rl) {
  const id = (await rl.question('ID do produto: ')).trim();

  if (!/^[0-9a-f]{24}$/i.test(id)) {
    throw new Error('Copie o ID de 24 caracteres exibido no cadastro ou na lista.');
  }

  return id;
}

async function lerProduto(rl) {
  const nome = (await rl.question('Nome: ')).trim();
  const textoPreco = (await rl.question('Preço: ')).trim();
  const preco = Number(textoPreco.replace(',', '.'));

  if (!nome) {
    throw new Error('Informe o nome do produto.');
  }

  if (!/^\d+(?:[.,]\d{1,2})?$/.test(textoPreco) || !Number.isFinite(preco)) {
    throw new Error('Informe um preço válido, como 12,90.');
  }

  const descricao = (await rl.question('Descrição: ')).trim();
  return { nome, preco, descricao };
}

function formatarProduto(produto) {
  return {
    id: produto._id.toString(),
    nome: produto.nome,
    preco: produto.preco,
    descricao: produto.descricao,
  };
}

async function main() {
  await conectarBanco();
  console.log('Conectado ao MongoDB!');

  const rl = readline.createInterface({ input, output });

  try {
    let executando = true;

    while (executando) {
      const opcao = (await rl.question(menu)).trim();

      try {
        switch (opcao) {
          case '1': {
            const { nome, preco, descricao } = await lerProduto(rl);
            const produto = await createProduto(nome, preco, descricao);
            console.log(`Produto cadastrado. ID: ${produto._id.toString()}`);
            break;
          }

          case '2': {
            const produtos = await consultarProdutos();

            if (produtos.length === 0) {
              console.log('Nenhum produto cadastrado.');
            } else {
              console.table(produtos.map(formatarProduto));
            }
            break;
          }

          case '3': {
            const id = await lerId(rl);
            const produto = await consultarCodProdutos(id);

            if (produto) {
              console.table([formatarProduto(produto)]);
            } else {
              console.log('Produto não encontrado.');
            }
            break;
          }

          case '4': {
            const id = await lerId(rl);
            const { nome, preco, descricao } = await lerProduto(rl);
            const produto = await atualizarProduto(id, nome, preco, descricao);

            console.log(produto ? 'Produto atualizado.' : 'Produto não encontrado.');
            break;
          }

          case '5': {
            const id = await lerId(rl);
            const excluido = await deletarProduto(id);

            console.log(excluido ? 'Produto deletado.' : 'Produto não encontrado.');
            break;
          }

          case '6':
            executando = false;
            break;

          default:
            console.log('Opção inválida. Escolha de 1 a 6.');
        }
      } catch (erro) {
        console.error('Erro na operação:', erro.message);
      }
    }
  } finally {
    rl.close();
  }
}

main()
  .finally(fecharBanco)
  .catch(erro => {
    console.error('Erro ao iniciar ou executar o menu:', erro.message);
    process.exitCode = 1;
  });