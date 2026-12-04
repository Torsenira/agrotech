# AgroTech · Fase 4

Protótipo do site AgroTech (PBL FIAP, ODS 2 Meta 2.3) em HTML, CSS/Bootstrap 5 e JavaScript puro.

## Páginas
| Arquivo | Conteúdo |
|---|---|
| `index.html` | Início, chamada para o calendário e **link do Pitch Vídeo da Fase 4** |
| `solucao.html` | Problema, como funciona, **calendário "Posso plantar agora?" (nova funcionalidade)**, parceiros |
| `contato.html` | Formulário **Fale conosco** com validação em JavaScript |
| `404.html` | Página de erro amigável (usada automaticamente no GitHub Pages / Netlify) |

## Fale conosco: regras de validação (`js/contato.js`)
| Campo | Regra | Mensagem mostrada |
|---|---|---|
| Nome completo | não pode ficar em branco | O nome não pode ficar em branco. |
| | precisa de nome **e** sobrenome | Digite também o sobrenome. |
| | nome e sobrenome com pelo menos 2 letras cada | O nome / sobrenome precisa ter pelo menos 2 letras. |
| | só letras | Use apenas letras no nome. |
| E-mail | não pode ficar em branco | O e-mail não pode ficar em branco. |
| | formato válido (`usuario@dominio.ext`) | Digite um e-mail válido, como voce@exemplo.com. |
| Mensagem | não pode ficar em branco (espaços não contam) | A mensagem não pode ficar em branco. |
| | no máximo 500 caracteres | A mensagem pode ter no máximo 500 caracteres. Apague N caracteres. |
| Telefone (extra, opcional) | se preenchido, DDD + número; máscara automática | Telefone incompleto. |
| Você é (extra) | escolher uma opção | Escolha uma das opções. |
| Aceite (extra) | marcar | Marque esta opção para podermos responder. |

A validação acontece ao sair de cada campo, é refeita a cada tecla depois disso e roda em todos os campos ao clicar em **Enviar**. Os erros aparecem embaixo de cada campo e num resumo no topo, com links que levam direto ao campo.

### Casos de teste (para o vídeo)
| Entrada | Resultado esperado |
|---|---|
| Nome vazio | erro "não pode ficar em branco" |
| `Antonio` | erro "digite também o sobrenome" |
| `A Silva` | erro "o nome precisa ter pelo menos 2 letras" |
| `Antonio S` | erro "o sobrenome precisa ter pelo menos 2 letras" |
| `Jo3o Silva` | erro "use apenas letras" |
| `Antônio Silva` | ok (borda verde) |
| E-mail `antonio@` ou `abc` | erro de formato |
| `antonio@exemplo.com` | ok |
| Mensagem só com espaços | erro "não pode ficar em branco" |
| Mensagem com 501 caracteres | contador fica vermelho e erro "máximo 500" |
| Tudo certo | "Enviando..." e depois "Mensagem enviada, Antônio!" |

## Nova funcionalidade: "Posso plantar agora?" (`js/calendario.js`)
Na página A solução, o usuário escolhe cultura (feijão, milho, mandioca, tomate, alface), região e mês (já vem o mês atual). O site responde se é boa época, mostra a próxima janela de plantio, uma dica de manejo e uma faixa com os 12 meses destacando a época certa. A última escolha fica salva no navegador. Os dados são ilustrativos; a versão final usaria o ZARC da Embrapa.

## Usabilidade aplicada (Anexo I)
- **Simples e intuitivo:** uma ação principal por seção, botões com verbo ("Testar o calendário", "Enviar mensagem").
- **Navegação clara:** menu igual em todas as páginas com a página atual destacada; trilha "Início › Página"; atalhos "Nesta página" na página A solução; rodapé com links para todas as páginas; botão "voltar ao topo".
- **Carregamento rápido:** sem imagens pesadas, scripts com `defer`, vídeo com `loading="lazy"`, CSS e JS próprios pequenos.
- **Responsivo:** Bootstrap 5 com grid; testado em 375 px sem rolagem horizontal; botões com no mínimo 44 px de altura para toque.
- **Comunicação clara:** textos curtos e diretos, linguagem do produtor rural, dicas de preenchimento e exemplo em cada campo.
- **Evitar erros e frustrações:** validação com mensagens específicas, contador de caracteres que muda de cor, resumo de erros com links, confirmação de envio, botão para limpar o formulário, página 404 com caminhos de volta.
- **Acessibilidade:** link "Pular para o conteúdo" (aparece com Tab), foco visível em amarelo, `aria-invalid`/`aria-describedby` nos campos, avisos lidos por leitores de tela (`aria-live`), respeito a "reduzir movimento".

## Como rodar
Abra `index.html` no navegador, ou publique a pasta inteira no GitHub Pages / Netlify.
