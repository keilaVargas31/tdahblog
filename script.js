// Validação formulário contato
document.getElementById('contact-form').addEventListener('submit', function(event) {
  event.preventDefault();

  const nome = document.getElementById('nome').value;
  const email = document.getElementById('email').value;
  const mensagem = document.getElementById('mensagem').value;

  if (nome === '' || email === '' || mensagem === '') {
    feedbackMensagem.textContent = 'Por favor, preencha todos os campos!';
    feedbackMensagem.style.color = 'red';
  } else {
    feedbackMensagem.textContent = 'Mensagem enviada com sucesso!';
    feedbackMensagem.style.color = 'green';
     this.reset();
  }
});

// Busca posts no blog
const campoBusca = document.getElementById('busca');
const posts = document.querySelectorAll('.post');

campoBusca.addEventListener('input', function () {
  const termo = this.value.toLowerCase();

  posts.forEach(post => {
    const conteudo = post.innerText.toLowerCase();
    if (conteudo.includes(termo)) {
      post.style.display = 'block';
    } else {
      post.style.display = 'none';
    }
  });
});
