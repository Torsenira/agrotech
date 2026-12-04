// Fale conosco: validação dos campos em JavaScript
// Regras da Fase 4:
//  - Nome completo: não pode ficar em branco, precisa de nome e sobrenome,
//    e nome e sobrenome devem ter pelo menos 2 letras cada.
//  - E-mail: não pode ficar em branco e precisa estar num formato válido.
//  - Mensagem: não pode ficar em branco e tem no máximo 500 caracteres.

const LIMITE_MENSAGEM = 500;

const form = document.getElementById('form-contato');
const campos = {
  nome: document.getElementById('nome'),
  email: document.getElementById('email'),
  telefone: document.getElementById('telefone'),
  perfil: document.getElementById('perfil'),
  mensagem: document.getElementById('mensagem'),
  aceite: document.getElementById('aceite')
};
const rotulos = {
  nome: 'Nome completo', email: 'E-mail', telefone: 'Telefone',
  perfil: 'Você é', mensagem: 'Mensagem', aceite: 'Concordo em ser contatado'
};
const contador = document.getElementById('contador');
const resumo = document.getElementById('resumo-erros');
const sucesso = document.getElementById('sucesso');
const botao = document.getElementById('btn-enviar');

// ---------- Regras de cada campo (devolvem '' quando está tudo certo) ----------

function validarNome(valor) {
  const nome = valor.trim().replace(/\s+/g, ' ');
  if (nome === '') return 'O nome não pode ficar em branco.';
  if (/[^A-Za-zÀ-ÖØ-öø-ÿ' -]/.test(nome)) return 'Use apenas letras no nome (sem números ou símbolos).';

  const partes = nome.split(' ');
  if (partes.length < 2) return 'Digite também o sobrenome. Ex.: Antônio Silva.';

  const letras = (p) => p.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '').length;
  const primeiro = partes[0];
  const ultimo = partes[partes.length - 1];
  if (letras(primeiro) < 2) return 'O nome precisa ter pelo menos 2 letras.';
  if (letras(ultimo) < 2) return 'O sobrenome precisa ter pelo menos 2 letras.';
  return '';
}

function validarEmail(valor) {
  const email = valor.trim();
  if (email === '') return 'O e-mail não pode ficar em branco.';
  // usuario@dominio.ext — sem espaços, com @ e um domínio com ponto
  const formato = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;
  if (!formato.test(email) || email.includes('..')) {
    return 'Digite um e-mail válido, como voce@exemplo.com.';
  }
  return '';
}

function validarTelefone(valor) {
  const digitos = valor.replace(/\D/g, '');
  if (digitos === '') return ''; // opcional
  if (digitos.length < 10) return 'Telefone incompleto. Use DDD + número, ex.: (42) 99999-9999.';
  return '';
}

function validarPerfil(valor) {
  return valor === '' ? 'Escolha uma das opções.' : '';
}

function validarMensagem(valor) {
  if (valor.trim() === '') return 'A mensagem não pode ficar em branco.';
  if (valor.length > LIMITE_MENSAGEM) {
    const excesso = valor.length - LIMITE_MENSAGEM;
    return `A mensagem pode ter no máximo ${LIMITE_MENSAGEM} caracteres. Apague ${excesso} caractere${excesso > 1 ? 's' : ''}.`;
  }
  return '';
}

function validarAceite(marcado) {
  return marcado ? '' : 'Marque esta opção para podermos responder.';
}

const regras = {
  nome: () => validarNome(campos.nome.value),
  email: () => validarEmail(campos.email.value),
  telefone: () => validarTelefone(campos.telefone.value),
  perfil: () => validarPerfil(campos.perfil.value),
  mensagem: () => validarMensagem(campos.mensagem.value),
  aceite: () => validarAceite(campos.aceite.checked)
};

// ---------- Mostrar / esconder erro de um campo ----------

function mostrarEstado(id, erro) {
  const campo = campos[id];
  const caixaErro = document.getElementById(id + '-erro');
  caixaErro.textContent = erro;
  campo.classList.toggle('is-invalid', erro !== '');
  // Telefone vazio é aceito, mas não ganha o "verde" de campo preenchido
  const preenchido = id !== 'telefone' || campo.value !== '';
  campo.classList.toggle('is-valid', erro === '' && preenchido);
  campo.setAttribute('aria-invalid', erro !== '' ? 'true' : 'false');
}

function validarCampo(id) {
  const erro = regras[id]();
  mostrarEstado(id, erro);
  return erro;
}

// Valida ao sair do campo e, depois disso, a cada tecla (feedback imediato)
Object.keys(campos).forEach((id) => {
  const campo = campos[id];
  const evento = campo.type === 'checkbox' || campo.tagName === 'SELECT' ? 'change' : 'blur';
  campo.addEventListener(evento, () => {
    campo.dataset.tocado = 'sim';
    validarCampo(id);
  });
  campo.addEventListener('input', () => {
    if (campo.dataset.tocado) validarCampo(id);
  });
});

// ---------- Máscara do telefone: (42) 99999-9999 ----------
campos.telefone.addEventListener('input', () => {
  let n = campos.telefone.value.replace(/\D/g, '').slice(0, 11);
  if (n.length > 10) n = n.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
  else if (n.length > 6) n = n.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
  else if (n.length > 2) n = n.replace(/^(\d{2})(\d{0,5}).*/, '($1) $2');
  else if (n.length > 0) n = n.replace(/^(\d{0,2}).*/, '($1');
  campos.telefone.value = n;
});

// ---------- Contador de caracteres da mensagem ----------
function atualizarContador() {
  const total = campos.mensagem.value.length;
  const restante = LIMITE_MENSAGEM - total;
  contador.textContent = restante >= 0
    ? `${total}/${LIMITE_MENSAGEM} caracteres`
    : `${total}/${LIMITE_MENSAGEM} · ${-restante} a mais`;
  contador.classList.toggle('perto', restante >= 0 && restante <= 50);
  contador.classList.toggle('passou', restante < 0);
}
campos.mensagem.addEventListener('input', atualizarContador);

// ---------- Envio ----------
form.addEventListener('submit', (e) => {
  e.preventDefault();
  sucesso.hidden = true;

  const erros = Object.keys(campos)
    .map((id) => ({ id, erro: validarCampo(id) }))
    .filter((item) => item.erro !== '');

  if (erros.length > 0) {
    // Resumo no topo com link para cada campo com problema
    const plural = erros.length > 1;
    resumo.innerHTML =
      `<strong>${plural ? `Corrija ${erros.length} campos` : 'Corrija 1 campo'} para enviar:</strong>` +
      '<ul class="mb-0 mt-2">' +
      erros.map((item) => `<li><a href="#${item.id}">${rotulos[item.id]}</a>: ${item.erro}</li>`).join('') +
      '</ul>';
    resumo.hidden = false;
    Object.keys(campos).forEach((id) => { campos[id].dataset.tocado = 'sim'; });
    campos[erros[0].id].focus();
    return;
  }

  resumo.hidden = true;
  botao.disabled = true;
  botao.textContent = 'Enviando...';

  // Protótipo: simula o envio (não há servidor)
  setTimeout(() => {
    const primeiroNome = campos.nome.value.trim().split(/\s+/)[0];
    sucesso.innerHTML = `<strong>Mensagem enviada, ${primeiroNome}!</strong> Obrigado pelo contato. Responderemos em até 2 dias úteis.` +
      '<br><small>(Este é um protótipo: nenhuma mensagem foi realmente enviada.)</small>';
    limparFormulario();
    sucesso.hidden = false;
    sucesso.focus();
    sucesso.scrollIntoView({ behavior: 'smooth', block: 'center' });
    botao.disabled = false;
    botao.textContent = 'Enviar mensagem';
  }, 700);
});

// Links do resumo de erros levam o foco direto ao campo
resumo.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  e.preventDefault();
  document.getElementById(link.getAttribute('href').slice(1)).focus();
});

function limparFormulario() {
  form.reset();
  Object.keys(campos).forEach((id) => {
    const campo = campos[id];
    campo.classList.remove('is-valid', 'is-invalid');
    campo.removeAttribute('aria-invalid');
    delete campo.dataset.tocado;
    document.getElementById(id + '-erro').textContent = '';
  });
  resumo.hidden = true;
  atualizarContador();
}

form.addEventListener('reset', () => setTimeout(limparFormulario, 0));
