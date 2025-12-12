// VARIÁVEIS PRINCIPAIS DO QUIZ


// tempo padrão (em segundos) que o usuário tem para responder cada pergunta
let tempoPorPergunta = 15;

// array com todas as perguntas, alternativas e a alternativa correta
const quiz = [
  {pergunta:"Qual é o país de origem da Mondelēz International?",alternativas:["Alemanha", "Estados Unidos", "Brasil", "Canadá", "França"],correta:1},
  {pergunta:"Qual destas marcas pertence à Mondelēz?",alternativas:["Nutella", "Sonho de Valsa", "Oreo", "Baton", "Kit Kat"],correta:2},
  {pergunta:"Qual era o nome da empresa antes de se chamar Mondelēz?",alternativas:["Monde Foods", "Kraft Foods", "Nestlé Company", "Global Snacks", "Kraft Snacks"],correta:1},
  {pergunta:"Qual destes produtos é um chiclete da Mondelēz?",alternativas:["Halls", "Oreo", "Trident", "Bis", "Tang"],correta:2},
  {pergunta:"Qual desses é um biscoito salgado famoso da Mondelēz?",alternativas:["7 Belo", "Trident", "Clube Social", "Bis", "Bon o Bon"],correta:2},
  {pergunta:"A Mondelēz atua principalmente em qual setor?",alternativas:["Bebidas alcoólicas", "Higiene pessoal", "Brinquedos", "Snacks e alimentos", "Moda"],correta:3},
  {pergunta:"Qual desses é um chocolate da Mondelēz?",alternativas:["Galak", "Prestígio", "Bis", "Kinder", "Milkybar"],correta:2},
  {pergunta:"Em aproximadamente quantos países a Mondelēz opera?",alternativas:["5", "20", "35", "80", "150"],correta:3},
  {pergunta:"Qual destas balas é da Mondelēz?",alternativas:["Halls", "Mentos", "Tic Tac", "Fini", "Dori"],correta:0},
  {pergunta:"O nome 'Mondelēz' significa o quê?",alternativas:["Alegria do Mundo", "Doce Mundial", "Mistura de 'monde' + 'deliz'", "Snacks do futuro", "Global Food"],correta:2}
];

// array com caminhos das imagens de fundo para cada pergunta
const fundos = [
  "imagens/fundo1.jpg","imagens/fundo2.jpg","imagens/fundo3.jpg","imagens/fundo4.jpg","imagens/fundo5.jpg",
  "imagens/fundo6.jpg","imagens/fundo7.jpg","imagens/fundo8.jpg","imagens/fundo9.jpg","imagens/fundo10.jpg"
];

// índice da pergunta atual (começa em 0)
let indice = 0;

// tempo restante para a pergunta atual
let tempo = tempoPorPergunta;

// soma total dos pontos marcados pelo usuário
let pontos = 0;

// guarda a referência do setInterval (timer ativo)
let contador;

// perguntas que o usuário errou (serão listadas ao final)
let erros = [];




// FUNÇÕES DA TELA DE INÍCIO DO QUIZ

function startQuiz(){ 
  // esconde a tela inicial
  document.getElementById("start-screen").style.display = "none";

  // exibe o container principal do quiz
  document.getElementById("quiz-container").style.display = "block";

  // inicia a primeira pergunta
  iniciarPergunta();
}




// FUNÇÃO QUE MOSTRA UMA PERGUNTA


function iniciarPergunta(){ 
  // se todas as perguntas já foram respondidas, mostra o resultado
  if(indice >= quiz.length){
    mostrarResultado();
    return;
  }

  // troca a imagem de fundo para a correspondente à pergunta atual
  document.body.style.backgroundImage = `url('${fundos[indice]}')`;
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";

  // pega a pergunta atual
  const q = quiz[indice];

  // exibe o texto da pergunta numerada
  document.getElementById("question-text").textContent = (indice + 1) + ") " + q.pergunta;

  // seleciona a área das alternativas e limpa antes de recriar
  const area = document.getElementById("options");
  area.innerHTML = "";

  // cria cada botão de alternativa dinamicamente
  q.alternativas.forEach((alt, i) => {
    const btn = document.createElement("button"); // cria um botão
    btn.textContent = alt;                         // texto do botão
    btn.onclick = () => responder(i);              // ação ao clicar
    area.appendChild(btn);                         // adiciona à tela
  });

  // reinicia o tempo da pergunta
  tempo = tempoPorPergunta;
  document.getElementById("time-left").textContent = tempo;

  // inicia o cronômetro
  iniciarTimer();
}




// FUNÇÃO DO TIMER (CONTAGEM REGRESSIVA)

function iniciarTimer(){
  // impede múltiplos timers
  clearInterval(contador);

  // inicia o contador
  contador = setInterval(() => {
    tempo--; // diminui 1 segundo
    document.getElementById("time-left").textContent = tempo; // atualiza o relógio na tela

    // se o tempo acabou
    if(tempo <= 0){
      clearInterval(contador);          // para o timer
      erros.push(quiz[indice].pergunta); // registra como erro
      indice++;                          // vai para próxima pergunta
      iniciarPergunta();                 // carrega a próxima
    }

  }, 1000); // intervalo de 1 segundo
}




// FUNÇÃO QUE TRATA UMA RESPOSTA


function responder(i){
  // para o timer
  clearInterval(contador);

  // verifica se acertou
  if(i === quiz[indice].correta){
    pontos += 10; // soma 10 pontos
  } else {
    // adiciona a pergunta à lista de erros
    erros.push(quiz[indice].pergunta);
  }

  // passa para próxima pergunta
  indice++;

  // carrega próxima pergunta
  iniciarPergunta();
}




// FUNÇÃO QUE MOSTRA O RESULTADO FINAL


function mostrarResultado(){
  // se não houve erros, mostra "Nenhuma!"
  let listaErros = erros.length > 0 ? erros.join("<br>") : "Nenhuma!";

  // substitui o conteúdo do quiz pela tela final
  document.getElementById("quiz-container").innerHTML = `
    <h2>Resultado Final</h2>
    <p>Pontuação: <strong>${pontos}</strong></p>
    <h3>Perguntas erradas:</h3>
    <p>${listaErros}</p>
  `;
}
