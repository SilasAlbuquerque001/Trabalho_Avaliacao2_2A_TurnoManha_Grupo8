1. Identificação do projeto

Trabalho da 2ª Avaliação – Desenvolvimento Web
Tema: Quiz Simples Configurável
Turma: 2MA
Período: 2° 
Data: 12/12/2025


Grupo formado pelos alunos 
Esley France Araújo Silva de Lima - Matrícula: 01039878 : trabalhou a parte do html
Samuel Marques da Silva - Matrícula: 01601631 : trabalhou a parte do CSS
Silas Rafael Vieira de Albuquerque - Matrícula: 01710966: trabalhou a parte do Javascripct 

2. Instruções de Execução

Baixe o arquivo ZIP e extraia o conteúdo.

Abra o arquivo index.html diretamente em qualquer navegador moderno (Chrome, Firefox, Edge).

Todo o projeto funciona offline, sem dependências externas ou necessidade de servidor.

3. Sobre o Código-Base Fornecido pelo Professor

O projeto foi desenvolvido a partir de um código-base simples disponibilizado pelo professor, contendo:

Estrutura HTML inicial do quiz

Layout básico com CSS simples

Estrutura geral do JavaScript, incluindo:

Funções principais (iniciarPergunta, responder, mostrarResultado)

Lógica básica de timer

Organização inicial do array de perguntas

Esses elementos foram reaproveitados, porém ampliados e modificados pelo grupo para atender aos requisitos completos da avaliação.

4. O que foi Reaproveitado (do código-base)

Estrutura principal do HTML com os elementos question-text, options, timer e quiz-container.

Layout básico do CSS (container centralizado, botões simples, fonte padrão).

Estrutura funcional do JavaScript, incluindo:

Lógica geral do timer

Funções principais que controlam o fluxo das perguntas

Construção inicial do array de perguntas

Organização dos arquivos (HTML + CSS + JS separados).

Essas partes serviram como base para o desenvolvimento do projeto final.

5. O que foi Criado e Modificado pelo Grupo

5.1. Perguntas e Estrutura do Quiz

Ampliação e personalização completa do array quiz[], incluindo:

Novas perguntas

Novas alternativas

Campo adicional pontos para pontuação por questão

Ajustes da lógica para contabilizar pontuação dinâmica.

5.2. Imagens de Fundo

Implementação de troca automática de imagens de fundo a cada pergunta, incluindo:

Criação do array fundos[]

Configuração dinâmica do estilo:

backgroundImage

backgroundSize: cover

backgroundPosition: center

5.3. Lógica de Timer e Navegação

Adaptação do timer para pular automaticamente para a próxima questão quando o tempo se esgota.

Ajustes estruturais para evitar conflitos de contagem regressiva.

5.4. Exibição Final de Resultados

Alteração da função mostrarResultado() com:

Exibição do total de pontos

Número de perguntas respondidas

Estrutura visual mais organizada

5.5. Melhorias de Interface

Adaptação visual do layout para melhor leitura e contraste.

Organização do CSS para deixar o projeto mais limpo.

6. Garantia de Originalidade

De acordo com as regras da avaliação:

Nenhum trecho de código foi copiado de sites ou ferramentas externas.

Todo o código foi escrito manualmente pelo grupo, com base no entendimento do código-base fornecido pelo professor.

Alterações, ampliações e implementações adicionais foram realizadas unicamente pelos integrantes, respeitando as regras da disciplina.

7. Navegadores Testados

Google Chrome (versão atual)

Microsoft Edge

O quiz funcionou corretamente em ambos.