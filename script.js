// Função para adicionar item ao carrinho (usada na loja.html)
function adicionarAoCarrinho(nome, preco) {
  // Pega o carrinho atual (ou cria um novo se estiver vazio)
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

  // Adiciona o novo produto
  carrinho.push({ nome, preco });

  // Salva novamente no localStorage
  localStorage.setItem('carrinho', JSON.stringify(carrinho));

  alert(`${nome} foi adicionado ao carrinho!`);
}

// Função para carregar os itens do carrinho (usada em carrinho.html)
function carregarCarrinho() {
  const container = document.getElementById('carrinho-container');
  const totalElement = document.getElementById('total');

  // Evita erro se não estiver na página de carrinho
  if (!container) return;

  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  container.innerHTML = '';

  if (carrinho.length === 0) {
    container.innerHTML = '<p>Seu carrinho está vazio 🛍️</p>';
    totalElement.textContent = '';
    return;
  }

  let total = 0;
  carrinho.forEach((item, index) => {
    total += item.preco;
    container.innerHTML += `
      <div class="item-carrinho">
        <p>${item.nome} - R$ ${item.preco.toFixed(2)}</p>
        <button onclick="removerItem(${index})">Remover</button>
      </div>
    `;
  });

  totalElement.textContent = `Total: R$ ${total.toFixed(2)}`;
}

// Função para remover item específico do carrinho
function removerItem(index) {
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  carrinho.splice(index, 1);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  carregarCarrinho();
}

// Função para limpar completamente o carrinho
function limparCarrinho() {
  localStorage.removeItem('carrinho');
  carregarCarrinho();
}

// Chama automaticamente ao abrir a página do carrinho
window.addEventListener('load', carregarCarrinho);







































































































































/*// script.js

// Função para adicionar produto ao carrinho
function adicionarAoCarrinho(nome) {
  const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  const item = { nome: nome };
  carrinho.push(item);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  alert(`"${nome}" foi adicionado ao carrinho!`);
}

// Configura os botões de adicionar nos produtos
function configurarBotoesAdicionar() {
  const botoes = document.querySelectorAll('.btn-carrinho');
  botoes.forEach(botao => {
    botao.addEventListener('click', event => {
      const produtoDiv = event.target.closest('.produto');
      if (!produtoDiv) return;
      const nomeElement = produtoDiv.querySelector('h4');
      const nome = nomeElement ? nomeElement.textContent.trim() : 'Produto sem nome';
      adicionarAoCarrinho(nome);
    });
  });
}

// Função para carregar os itens do carrinho (sem preços)
function carregarCarrinho() {
  const container = document.getElementById('carrinho-container');
  if (!container) return;
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  container.innerHTML = '';

  if (carrinho.length === 0) {
    container.innerHTML = '<li class="vazio">Seu carrinho está vazio 🛍️</li>';
    return;
  }

  carrinho.forEach((item, index) => {
    container.innerHTML += `
      <li class="item-carrinho">
        <div class="info-item">
          <p>${item.nome}</p>
        </div>
        <button type="button" onclick="removerItem(${index})">Remover</button>
      </li>
    `;
  });
}

// Função para remover item do carrinho
function removerItem(index) {
  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  if (index < 0 || index >= carrinho.length) return;
  carrinho.splice(index, 1);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  carregarCarrinho();
}

// Função para limpar todo o carrinho (usada após compra)
function limparCarrinho() {
  localStorage.removeItem('carrinho');
  carregarCarrinho();
}

// Evento para configurar ações quando o documento for carregado
document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelectorAll('.btn-carrinho').length) {
    configurarBotoesAdicionar();
  }
  if (document.getElementById('carrinho-container')) {
    carregarCarrinho();
    const botaoComprar = document.getElementById('comprar-agora');
    if (botaoComprar) {
      botaoComprar.addEventListener('click', () => {
        let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
        if (carrinho.length === 0) {
          alert('Seu carrinho está vazio.');
        } else {
          if (confirm('Deseja finalizar a compra?')) {
            limparCarrinho();
            alert('Compra concluída com sucesso!');
            // Você pode redirecionar para confirmação: window.location = 'confirmacao.html';
          }
        }
      });
    }
  }
});*/ 
