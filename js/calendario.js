// "Posso plantar agora?" — calendário de plantio simplificado
// Dados ILUSTRATIVOS para o protótipo. O AgroTech real consultaria o ZARC (Embrapa).
// Cada lista guarda os meses (1 = janeiro ... 12 = dezembro) indicados para o plantio.

const MESES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];

const CALENDARIO = {
  feijao: {
    artigo: 'o',
    nome: 'Feijão',
    dica: 'Evite colher em época de chuva forte: o grão pode mofar.',
    regioes: { sul: [8, 9, 10, 1, 2], sudeste: [9, 10, 11, 2, 3], 'centro-oeste': [10, 11, 12, 2, 3], nordeste: [3, 4, 5, 6], norte: [4, 5, 6] }
  },
  milho: {
    artigo: 'o',
    nome: 'Milho',
    dica: 'Plante com o solo úmido, logo depois das primeiras chuvas.',
    regioes: { sul: [8, 9, 10, 11, 12], sudeste: [9, 10, 11, 12], 'centro-oeste': [10, 11, 12, 1, 2], nordeste: [2, 3, 4, 5], norte: [11, 12, 1] }
  },
  mandioca: {
    artigo: 'a',
    nome: 'Mandioca',
    dica: 'Use manivas (pedaços do caule) de plantas sadias, com 15 a 20 cm.',
    regioes: { sul: [8, 9, 10], sudeste: [9, 10, 11, 12], 'centro-oeste': [10, 11, 12], nordeste: [3, 4, 5, 6], norte: [11, 12, 1, 2, 3, 4] }
  },
  tomate: {
    artigo: 'o',
    nome: 'Tomate',
    dica: 'Prefere tempo seco e ameno; muita chuva favorece doenças nas folhas.',
    regioes: { sul: [8, 9, 10, 11], sudeste: [2, 3, 4, 5, 6, 7, 8], 'centro-oeste': [3, 4, 5, 6, 7], nordeste: [4, 5, 6, 7, 8, 9], norte: [5, 6, 7, 8] }
  },
  alface: {
    artigo: 'a',
    nome: 'Alface',
    dica: 'No calor forte, plante em local com meia-sombra e regue de manhã cedo.',
    regioes: { sul: [1, 2, 3, 4, 5, 8, 9, 10, 11, 12], sudeste: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], 'centro-oeste': [3, 4, 5, 6, 7, 8, 9], nordeste: [4, 5, 6, 7, 8, 9], norte: [5, 6, 7, 8, 9] }
  }
};

const NOMES_REGIAO = { sul: 'Sul', sudeste: 'Sudeste', 'centro-oeste': 'Centro-Oeste', nordeste: 'Nordeste', norte: 'Norte' };

const formCal = document.getElementById('form-calendario');
const selCultura = document.getElementById('cal-cultura');
const selRegiao = document.getElementById('cal-regiao');
const selMes = document.getElementById('cal-mes');
const resultado = document.getElementById('cal-resultado');
const faixa = document.getElementById('cal-meses');

// Começa no mês atual
selMes.value = String(new Date().getMonth() + 1);

// Lembra a última escolha neste navegador (se o navegador permitir)
try {
  const salvo = JSON.parse(localStorage.getItem('agrotech-calendario') || '{}');
  if (salvo.cultura && CALENDARIO[salvo.cultura]) selCultura.value = salvo.cultura;
  if (salvo.regiao && NOMES_REGIAO[salvo.regiao]) selRegiao.value = salvo.regiao;
} catch (e) { /* sem armazenamento: segue normal */ }

function proximaJanela(meses, mesAtual) {
  for (let i = 1; i <= 12; i++) {
    const m = ((mesAtual - 1 + i) % 12) + 1;
    if (meses.includes(m)) return m;
  }
  return null;
}

function desenharFaixa(meses, mesEscolhido) {
  faixa.innerHTML = MESES.map((nome, i) => {
    const m = i + 1;
    const classes = ['mes'];
    if (meses.includes(m)) classes.push('bom');
    if (m === mesEscolhido) classes.push('atual');
    const estado = meses.includes(m) ? 'bom para plantar' : 'fora da época';
    return `<li class="${classes.join(' ')}" title="${nome}: ${estado}"><span aria-hidden="true">${nome.slice(0, 3)}</span><span class="visually-hidden">${nome}: ${estado}${m === mesEscolhido ? ' (mês escolhido)' : ''}</span></li>`;
  }).join('');
}

function consultar() {
  const cultura = CALENDARIO[selCultura.value];
  const regiao = selRegiao.value;

  if (!cultura || !regiao) {
    resultado.className = 'cal-resultado neutro';
    resultado.innerHTML = 'Escolha a <strong>cultura</strong> e a <strong>região</strong> para ver a recomendação.';
    faixa.innerHTML = '';
    return;
  }

  const meses = cultura.regioes[regiao];
  const mes = Number(selMes.value);
  const nomeMes = MESES[mes - 1].toLowerCase();
  desenharFaixa(meses, mes);

  if (meses.includes(mes)) {
    resultado.className = 'cal-resultado bom';
    resultado.innerHTML = `<strong>Sim, é boa época.</strong> ${cultura.artigo.toUpperCase()} ${cultura.nome.toLowerCase()} pode ser plantad${cultura.artigo} em ${nomeMes} na região ${NOMES_REGIAO[regiao]}.<br><span class="dica">Dica: ${cultura.dica}</span>`;
  } else {
    const prox = proximaJanela(meses, mes);
    resultado.className = 'cal-resultado ruim';
    resultado.innerHTML = `<strong>Melhor esperar.</strong> ${nomeMes.charAt(0).toUpperCase() + nomeMes.slice(1)} está fora da época de ${cultura.nome.toLowerCase()} na região ${NOMES_REGIAO[regiao]}. ` +
      `A próxima janela começa em <strong>${MESES[prox - 1].toLowerCase()}</strong>.<br><span class="dica">Dica: ${cultura.dica}</span>`;
  }

  try {
    localStorage.setItem('agrotech-calendario', JSON.stringify({ cultura: selCultura.value, regiao }));
  } catch (e) { /* ignora */ }
}

formCal.addEventListener('submit', (e) => { e.preventDefault(); consultar(); });
[selCultura, selRegiao, selMes].forEach((s) => s.addEventListener('change', consultar));
consultar();
