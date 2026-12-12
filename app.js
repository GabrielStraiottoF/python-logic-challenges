const QUESTIONS = [
  {id:1,level:"facil",topic:"Variáveis",title:"Armazenando valores",description:"A variável nome deve receber um texto. Qual valor completa a atribuição?",before:["nome = "],after:["print(nome)"],answers:['"Ada"',"'Ada'"],hint:"Textos em Python precisam ficar entre aspas.",explanation:"Strings são representadas entre aspas simples ou duplas. Ambas as formas são válidas.",solution:'"Ada" ou \'Ada\''},
  {id:2,level:"facil",topic:"Operadores",title:"Somando dois números",description:"Complete a expressão para que total armazene a soma de a com b.",before:["a = 12","b = 8","total = a "],after:["print(total)  # 20"],answers:["+ b"],hint:"O operador de adição em Python é o mesmo usado na matemática.",explanation:"O operador + realiza a adição numérica quando os dois operandos são números.",solution:"+ b"},
  {id:3,level:"facil",topic:"Condicionais",title:"Verificando a idade",description:"A mensagem deve aparecer quando idade for maior ou igual a 18.",before:["idade = 20","if idade "],after:[ "    print('Maior de idade')"],answers:[">= 18", ">=18"],hint:"Use o operador de comparação que inclui igualdade.",explanation:"O operador >= significa maior ou igual. A condição retorna True para 18 e valores superiores.",solution:">= 18"},
  {id:4,level:"facil",topic:"Strings",title:"Contando caracteres",description:"A função deve devolver a quantidade de caracteres do texto recebido.",before:["def contar(texto):","    return "],after:[] ,answers:["len(texto)","len (texto)"],hint:"Existe uma função nativa que retorna o tamanho de uma sequência.",explanation:"len() retorna o número de elementos de strings, listas, tuplas e outras sequências.",solution:"len(texto)"},
  {id:5,level:"facil",topic:"Listas",title:"Acessando o primeiro item",description:"Listas começam no índice zero. Recupere o primeiro elemento.",before:["linguagens = ['Python', 'Java', 'C']","primeira = linguagens["],after:["print(primeira)  # Python"],answers:["0"],hint:"O primeiro índice de uma lista Python é zero.",explanation:"O índice 0 acessa o primeiro elemento da lista.",solution:"0"},
  {id:6,level:"facil",topic:"Laços",title:"Repetindo uma ação",description:"Faça o laço executar exatamente cinco vezes, com valores de 0 até 4.",before:["for numero in range("],after:[":","    print(numero)"],answers:["5"],hint:"O limite final de range não é incluído na sequência.",explanation:"range(5) gera 0, 1, 2, 3 e 4: cinco iterações.",solution:"5"},

  {id:7,level:"intermediario",topic:"Laços e condições",title:"Somando números pares",description:"Some apenas os números pares da lista. Complete a condição do if.",before:["numeros = [3, 8, 5, 12, 7]","soma = 0","for n in numeros:","    if "],after:[":","        soma += n","print(soma)  # 20"],answers:["n % 2 == 0","n%2==0"],hint:"O operador % retorna o resto da divisão. Um número par tem resto zero ao dividir por 2.",explanation:"n % 2 == 0 identifica os valores divisíveis por 2 sem resto.",solution:"n % 2 == 0"},
  {id:8,level:"intermediario",topic:"List comprehension",title:"Filtrando uma lista",description:"Crie uma nova lista contendo somente os números maiores que 10.",before:["valores = [4, 12, 7, 18, 9]","maiores = [v for v in valores "],after:["print(maiores)  # [12, 18]"],answers:["if v > 10]","if v>10]"],hint:"Na compreensão de lista, a condição de filtro vem depois do for.",explanation:"A expressão [v for v in valores if v > 10] percorre os itens e mantém somente os que atendem à condição.",solution:"if v > 10]"},
  {id:9,level:"intermediario",topic:"Dicionários",title:"Acessando um dicionário",description:"Recupere a nota associada à chave 'matematica'.",before:["notas = {'matematica': 9, 'historia': 7}","nota = notas["],after:["print(nota)"],answers:["'matematica']"],hint:"A chave é uma string, então precisa de aspas e o colchete deve ser fechado.",explanation:"Dicionários armazenam pares chave-valor. A chave 'matematica' aponta para o valor 9.",solution:"'matematica']"},
  {id:10,level:"intermediario",topic:"Funções",title:"Definindo valor padrão",description:"Se o argumento mensagem não for informado, a função deve usar 'Olá'.",before:["def saudar(mensagem="],after:["):","    print(mensagem)"],answers:["'Olá'"],hint:"O valor padrão de um parâmetro é definido na assinatura da função.",explanation:"Parâmetros podem receber valores padrão. A função usa 'Olá' quando nenhuma mensagem é passada.",solution:"'Olá'"},
  {id:11,level:"intermediario",topic:"Tratamento de erros",title:"Capturando divisão inválida",description:"Complete o tipo de exceção que ocorre quando há uma tentativa de dividir por zero.",before:["try:","    resultado = 10 / 0","except "],after:[":","    print('Não é possível dividir por zero')"],answers:["ZeroDivisionError"],hint:"O nome da exceção é específico para divisão por zero.",explanation:"Python levanta ZeroDivisionError quando um número é dividido por zero.",solution:"ZeroDivisionError"},
  {id:12,level:"intermediario",topic:"Strings",title:"Normalizando texto",description:"Converta o texto para letras minúsculas antes de comparar.",before:["email = 'USUARIO@EXEMPLO.COM'","email_normalizado = email."],after:["print(email_normalizado)"],answers:["lower()"],hint:"O método começa com a palavra inglesa para 'inferior'.",explanation:"lower() retorna uma nova string com os caracteres alfabéticos em minúsculas.",solution:"lower()"},

  {id:13,level:"avancado",topic:"Algoritmos",title:"Removendo duplicatas",description:"Complete a expressão para produzir uma lista sem valores repetidos, preservando a ordem original.",before:["def remover_duplicados(itens):","    vistos = set()","    resultado = []","    for item in itens:","        if item "],after:[":","            resultado.append(item)","            vistos.add(item)","    return resultado"],answers:["not in vistos"],hint:"A condição deve ser verdadeira somente quando o item ainda não estiver no conjunto.",explanation:"O conjunto vistos permite verificar em tempo médio O(1) se o item já apareceu. A lista resultado preserva a ordem.",solution:"not in vistos"},
  {id:14,level:"avancado",topic:"Ordenação",title:"Ordenando por chave",description:"Ordene os registros pelo campo 'idade', do menor para o maior.",before:["pessoas = [{'nome':'Ana','idade':25}, {'nome':'Bia','idade':19}]","ordenadas = sorted(pessoas, key="],after:["print(ordenadas[0]['nome'])  # Bia"],answers:["lambda pessoa: pessoa['idade']","lambda p: p['idade']"],hint:"Use uma função lambda que receba cada dicionário e retorne sua idade.",explanation:"sorted aceita key para definir o valor de comparação. A lambda extrai a idade de cada pessoa.",solution:"lambda pessoa: pessoa['idade']"},
  {id:15,level:"avancado",topic:"Recursão",title:"Calculando fatorial",description:"A função já trata o caso base. Complete a chamada recursiva para calcular n!.",before:["def fatorial(n):","    if n <= 1:","        return 1","    return n * "],after:["print(fatorial(5))  # 120"],answers:["fatorial(n - 1)","fatorial(n-1)"],hint:"O fatorial de n é n multiplicado pelo fatorial do número anterior.",explanation:"A recursão reduz o problema: n! = n × (n−1)!. O caso base n <= 1 encerra as chamadas.",solution:"fatorial(n - 1)"},
  {id:16,level:"avancado",topic:"Estruturas de dados",title:"Contando frequências",description:"Use o método adequado para incrementar a frequência de uma chave que pode ainda não existir.",before:["frequencias = {}","for letra in 'banana':","    frequencias[letra] = frequencias."],after:["(letra, 0) + 1"],answers:["get"],hint:"Dicionários possuem um método que recebe uma chave e um valor de fallback.",explanation:"get(letra, 0) retorna a frequência atual ou zero. Somar 1 atualiza a contagem sem KeyError.",solution:"get"},
  {id:17,level:"avancado",topic:"Geradores",title:"Produzindo valores sob demanda",description:"Transforme a função em um gerador que entregue cada quadrado sem criar uma lista inteira.",before:["def quadrados(limite):","    for n in range(limite):","        "],after:[],answers:["yield n ** 2","yield n**2"],hint:"A palavra-chave usada para produzir valores em geradores suspende a execução da função.",explanation:"yield entrega um valor e preserva o estado da função para a próxima iteração, evitando materializar todos os resultados.",solution:"yield n ** 2"},
  {id:18,level:"avancado",topic:"Complexidade",title:"Busca binária",description:"Em uma busca binária crescente, se o valor do meio for menor que o alvo, qual atribuição move a busca para a metade direita?",before:["# inicio e fim delimitam o intervalo","meio = (inicio + fim) // 2","if valores[meio] < alvo:","    "],after:["# continua a busca à direita"],answers:["inicio = meio + 1","inicio=meio+1"],hint:"O próximo intervalo começa logo depois do índice do meio.",explanation:"Se o elemento do meio é menor que o alvo, todos os elementos à esquerda podem ser descartados. O novo início é meio + 1.",solution:"inicio = meio + 1"},

  {id:19,level:"mestre",topic:"Algoritmos",title:"Janela deslizante",description:"Encontre a maior soma de qualquer sequência contígua de k elementos. A janela já foi inicializada com os primeiros k valores. Complete a atualização ao avançar uma posição.",before:["def maior_soma_janela(nums, k):","    atual = sum(nums[:k])","    melhor = atual","    for i in range(k, len(nums)):","        atual = "],after:["        melhor = max(melhor, atual)","    return melhor"],answers:["atual + nums[i] - nums[i-k]","atual + nums[i]-nums[i-k]"],hint:"Ao mover a janela, adicione o novo elemento à direita e subtraia o elemento que saiu à esquerda.",explanation:"A janela deslizante atualiza a soma em O(1) por posição, resultando em O(n) no total, em vez de recalcular cada janela.",solution:"atual + nums[i] - nums[i-k]"},
  {id:20,level:"mestre",topic:"Programação dinâmica",title:"Subproblemas sobrepostos",description:"Na sequência de Fibonacci com memoização, use o cache para retornar imediatamente um resultado já calculado.",before:["def fib(n, memo=None):","    if memo is None:","        memo = {}","    if n in memo:","        return "],after:["    if n < 2:","        return n","    memo[n] = fib(n-1, memo) + fib(n-2, memo)","    return memo[n]"],answers:["memo[n]"],hint:"Se n já está no dicionário, o valor armazenado é exatamente a resposta procurada.",explanation:"A memoização armazena resultados de subproblemas. Isso reduz o tempo da versão recursiva de exponencial para O(n).",solution:"memo[n]"},
  {id:21,level:"mestre",topic:"Grafos",title:"Busca em largura",description:"Na BFS, marque o vizinho como visitado antes de inseri-lo na fila para evitar enfileirar o mesmo vértice várias vezes.",before:["from collections import deque","fila = deque([inicio])","visitados = {inicio}","while fila:","    atual = fila.popleft()","    for vizinho in grafo[atual]:","        if vizinho "],after:[":","            visitados.add(vizinho)","            fila.append(vizinho)"],answers:["not in visitados"],hint:"A condição verifica se o vizinho ainda não faz parte do conjunto de visitados.",explanation:"Marcar ao enfileirar evita duplicatas na fila. A BFS percorre o grafo em O(V + E) com lista de adjacência.",solution:"not in visitados"},
  {id:22,level:"mestre",topic:"Algoritmos",title:"Dois ponteiros",description:"A lista está ordenada. Em uma busca por par com soma alvo, se a soma atual for menor que o alvo, qual ponteiro deve avançar?",before:["esquerda, direita = 0, len(nums) - 1","while esquerda < direita:","    soma = nums[esquerda] + nums[direita]","    if soma < alvo:","        "],after:["    elif soma > alvo:","        direita -= 1"],answers:["esquerda += 1","esquerda+=1"],hint:"Como a lista está em ordem crescente, avance o ponteiro do menor valor para aumentar a soma.",explanation:"Mover esquerda para a direita aumenta ou mantém o valor da soma. Mover direita para a esquerda a reduz.",solution:"esquerda += 1"},
  {id:23,level:"mestre",topic:"Análise de algoritmos",title:"Prefix sum",description:"O vetor de soma prefixada já foi inicializado com zero. Complete a construção para que prefix[i+1] represente a soma até nums[i].",before:["prefix = [0] * (len(nums) + 1)","for i, valor in enumerate(nums):","    prefix[i + 1] = "],after:["print(prefix)"],answers:["prefix[i] + valor"],hint:"O prefixo seguinte é o prefixo anterior acrescido do valor atual.",explanation:"A soma prefixada permite responder consultas de intervalo [l, r] em O(1): prefix[r+1] - prefix[l].",solution:"prefix[i] + valor"},
  {id:24,level:"mestre",topic:"Backtracking",title:"Explorando combinações",description:"Em um algoritmo de backtracking para gerar subconjuntos, desfaça a escolha após a chamada recursiva para explorar outros caminhos.",before:["def explorar(candidatos, caminho, resultado):","    resultado.append(caminho.copy())","    for i, item in enumerate(candidatos):","        caminho.append(item)","        explorar(candidatos[i+1:], caminho, resultado)","        "],after:["# continua com a próxima escolha"],answers:["caminho.pop()"],hint:"Depois de explorar um ramo, remova o último elemento adicionado para restaurar o estado anterior.",explanation:"O backtracking alterna escolha, exploração e desfazer. pop() restaura o caminho para que a próxima combinação seja independente.",solution:"caminho.pop()"}
];

const LEVELS = {
  facil:{label:"Fácil",tag:"FÁCIL",className:"easy-tag"},
  intermediario:{label:"Intermediário",tag:"INTERMEDIÁRIO",className:"medium-tag"},
  avancado:{label:"Avançado",tag:"AVANÇADO",className:"hard-tag"},
  mestre:{label:"Mestre",tag:"MESTRE",className:"master-tag"}
};
const STORAGE_KEY = "pyquest-progress-v1";
let state = loadState();
let activeLevel = "facil";
let activeIndex = 0;
let checked = false;
const $ = (id) => document.getElementById(id);
const levelQuestions = () => QUESTIONS.filter(q => q.level === activeLevel);
const currentQuestion = () => levelQuestions()[activeIndex];

function loadState(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {answers:saved.answers || {}, attempts:saved.attempts || {}, correct:saved.correct || {}};
  } catch { return {answers:{},attempts:{},correct:{}}; }
}
function saveState(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function normalize(value){ return value.trim().replace(/\s+/g," ").replace(/\s*([=+*/<>:,])\s*/g,"$1").toLowerCase(); }
function isCorrect(question, answer){ return question.answers.some(expected => normalize(expected) === normalize(answer)); }
function escapeHtml(value){ return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch])); }
function renderCode(question){
  const lines = question.before.map((line,index) => line + (index === question.before.length - 1 ? "___" : ""));
  question.after.forEach(line => lines.push(line));
  return lines.map((line,index) =>
    '<span class="code-line"><span class="line-no">'+String(index+1).padStart(2,"0")+'</span>'+escapeHtml(line).replace("___",'<span class="blank-token">[ lacuna ]</span>')+'</span>'
  ).join("");
}
function render(){
  const question = currentQuestion();
  checked = false;
  $("current-level").textContent = LEVELS[activeLevel].tag;
  $("difficulty-tag").textContent = LEVELS[activeLevel].tag;
  $("difficulty-tag").className = "difficulty-tag " + LEVELS[activeLevel].className;
  $("topic-tag").textContent = question.topic;
  $("question-title").textContent = question.title;
  $("question-description").textContent = question.description;
  $("question-number").textContent = String(question.id).padStart(2,"0");
  $("question-counter").textContent = "QUESTÃO " + String(activeIndex+1).padStart(2,"0") + " / " + String(levelQuestions().length).padStart(2,"0");
  $("code-area").innerHTML = renderCode(question);
  $("answer-input").value = state.answers[question.id] || "";
  $("answer-input").disabled = false;
  $("feedback").className = "feedback hidden";
  $("check-button").classList.remove("hidden");
  $("next-button").classList.add("hidden");
  $("hint-button").textContent = "Ver dica";
  $("hint-button").dataset.visible = "false";
  $("previous-button").disabled = activeIndex === 0;
  $("previous-button").style.opacity = activeIndex === 0 ? ".35" : "1";
  updateDashboard();
  document.querySelectorAll(".level-button").forEach(button => button.classList.toggle("active",button.dataset.level===activeLevel));
}
function showFeedback(correct,question,detail){
  $("feedback").className = "feedback " + (correct ? "correct" : "incorrect");
  $("feedback-icon").textContent = correct ? "✓" : "!";
  $("feedback-title").textContent = correct ? "Resposta correta" : "Resposta incorreta";
  $("feedback-message").textContent = detail || (correct ? question.explanation : "Revise a lógica e tente novamente. " + question.explanation);
  $("solution-line").textContent = "RESPOSTA ESPERADA: " + question.solution;
}
function finishAnswer(question,answer,correct,detail){
  state.answers[question.id] = answer;
  state.attempts[question.id] = (state.attempts[question.id] || 0) + 1;
  if(correct) state.correct[question.id] = true;
  saveState();
  checked = true;
  $("answer-input").disabled = true;
  showFeedback(correct,question,detail);
  $("check-button").classList.add("hidden");
  $("next-button").classList.remove("hidden");
  $("next-button").textContent = activeIndex === levelQuestions().length-1 ? "Concluir nível ✓" : "Próximo desafio →";
  updateDashboard();
}
async function checkAnswer(){
  if(checked) return;
  const question = currentQuestion();
  const answer = $("answer-input").value;
  if(!answer.trim()){
    $("answer-input").focus();
    $("answer-help").textContent = "Digite uma resposta antes de verificar.";
    $("answer-help").style.color = "var(--red)";
    return;
  }
  $("answer-help").textContent = "Digite apenas o código que completa a lacuna, sem repetir o restante.";
  $("answer-help").style.color = "";
  if(isCorrect(question,answer)){
    finishAnswer(question,answer,true,question.explanation);
    return;
  }

  const checkButton = $("check-button");
  checkButton.disabled = true;
  checkButton.textContent = "Avaliando com IA...";
  $("answer-input").disabled = true;
  $("answer-help").textContent = "A resposta não corresponde às alternativas cadastradas. O avaliador está analisando se ela também resolve o exercício.";
  try {
    const response = await fetch("/api/check-answer",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({
        question:{
          id:question.id,level:question.level,topic:question.topic,title:question.title,
          description:question.description,before:question.before,after:question.after,
          explanation:question.explanation,solution:question.solution
        },
        answer,
        code:[...question.before.slice(0,-1),question.before[question.before.length-1]+answer,...question.after].join("\n")
      })
    });
    const result = await response.json().catch(()=>({}));
    if(!response.ok) throw new Error(result.error || "O serviço de avaliação está indisponível.");
    if(typeof result.correct !== "boolean") throw new Error("O avaliador retornou uma resposta inválida.");
    finishAnswer(question,answer,result.correct,result.feedback || question.explanation);
  } catch(error) {
    console.error("Falha na avaliação por IA:",error);
    $("answer-input").disabled = false;
    checkButton.disabled = false;
    checkButton.textContent = "Verificar resposta ↗";
    $("answer-help").textContent = "A avaliação por IA não está disponível no momento. Sua resposta não foi contabilizada. Tente novamente mais tarde.";
    $("answer-help").style.color = "var(--red)";
  }
}
function updateDashboard(){
  const completed = Object.keys(state.correct).length;
  const attempts = Object.values(state.attempts).reduce((sum,n)=>sum+n,0);
  const accuracy = attempts ? Math.round(completed/attempts*100) : 0;
  $("hero-score").innerHTML = completed + '<span>/24</span>';
  $("correct-count").textContent = completed;
  $("accuracy").textContent = accuracy + "%";
  $("progress-label").textContent = Math.round(completed/QUESTIONS.length*100) + "% concluído";
  $("progress-count").textContent = completed + " de " + QUESTIONS.length;
  $("progress-fill").style.width = (completed/QUESTIONS.length*100) + "%";
  document.querySelectorAll(".level-button").forEach(button => {
    const count = QUESTIONS.filter(q=>q.level===button.dataset.level && state.correct[q.id]).length;
    button.querySelector("b").textContent = String(count).padStart(2,"0") + "/06";
  });
}
function selectLevel(level){
  activeLevel = level;
  activeIndex = 0;
  render();
}
function nextQuestion(){
  if(activeIndex < levelQuestions().length-1){ activeIndex++; render(); return; }
  const order = Object.keys(LEVELS);
  const next = order[order.indexOf(activeLevel)+1];
  if(next){ selectLevel(next); return; }
  $("next-button").textContent = "Revisar desafios";
  $("next-button").onclick = () => selectLevel("facil");
  $("feedback-message").textContent = "Você chegou ao fim dos 24 desafios. Revise os itens e tente melhorar seu desempenho.";
}
function initializePyQuest(){
  const requiredIds = ["level-nav","check-button","answer-input","next-button","previous-button","hint-button","reset-button","code-area","feedback"];
  const missing = requiredIds.filter(id => !$(id));
  if(missing.length) {
    console.error("PyQuest: elementos ausentes no HTML:", missing);
    return;
  }

  $("level-nav").addEventListener("click",event=>{
    const button = event.target.closest("[data-level]");
    if(button) selectLevel(button.dataset.level);
  });

  // Delegação de evento: mantém a ação ligada mesmo se o conteúdo interno do botão mudar.
  document.addEventListener("click",event=>{
    const button = event.target.closest("#check-button");
    if(button && !button.disabled) {
      event.preventDefault();
      try { checkAnswer(); }
      catch(error) {
        console.error("Erro ao verificar resposta:",error);
        $("feedback").className = "feedback incorrect";
        $("feedback-icon").textContent = "!";
        $("feedback-title").textContent = "Não foi possível verificar";
        $("feedback-message").textContent = "Ocorreu um erro ao processar sua resposta. Atualize a página e tente novamente.";
      }
    }
  });

  $("answer-input").addEventListener("keydown",event=>{
    if(event.key==="Enter"){
      event.preventDefault();
      checked ? nextQuestion() : checkAnswer();
    }
  });
  $("next-button").addEventListener("click",nextQuestion);
  $("previous-button").addEventListener("click",()=>{if(activeIndex>0){activeIndex--;render();}});
  $("hint-button").addEventListener("click",()=>{
    const question = currentQuestion();
    const visible = $("hint-button").dataset.visible === "true";
    $("hint-button").dataset.visible = String(!visible);
    $("hint-button").textContent = visible ? "Ver dica" : question.hint;
  });
  $("reset-button").addEventListener("click",()=>{
    if(!confirm("Isso apagará as respostas e o progresso salvos neste navegador. Deseja continuar?")) return;
    state = {answers:{},attempts:{},correct:{}};
    saveState();
    selectLevel("facil");
  });
  render();
}

if(document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded",initializePyQuest,{once:true});
} else {
  initializePyQuest();
}