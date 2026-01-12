// string.js

const readline = require('readline');

// --- Funções para Teste ---

/**
 * 1. ReverseString: Inverte uma string.
 * @param {string} str A string a ser invertida.
 * @returns {string} A string invertida.
 */
function ReverseString(str) {
  if (typeof str !== 'string') {
    return 'Entrada inválida. Por favor, insira uma string.';
  }
  return str.split('').reverse().join('');
}

/**
 * 2. IsEven: Verifica se um número é par.
 * @param {number} num O número a ser verificado.
 * @returns {boolean|string} True se for par, False se for ímpar, ou mensagem de erro.
 */
function IsEven(num) {
  if (typeof num !== 'number' || isNaN(num)) {
    return 'Entrada inválida. Por favor, insira um número.';
  }
  return num % 2 === 0;
}

/**
 * 3. LongestWord: Retorna a maior palavra em uma frase.
 * @param {string} frase A frase a ser verificada.
 * @returns {string} Palavra.
 */
function LongestWord(frase) {
  // 1. Remove símbolos e mantém apenas palavras (alfanuméricos) [cite: 29]
  // 2. Ordena os resultados por tamanho decrescente (b.length - a.length) [cite: 29]
  // 3. Retorna o primeiro elemento, que é o maior [cite: 29]
  return frase.match(/[a-z0-9]+/gi).sort((a,b) => b.length - a.length)[0]; // [cite: 31]
}

/**
 * 4. CountVowels: Conte o número de vogais (a, e, i, o, u) em uma string.
 * @param {string} str A frase ou palavra a ser verificada.
 * @returns {num} Quantidade.
 */
function CountVowels(str) {
  // Usa Regex para encontrar todas as ocorrências de vogais (case-insensitive: /gi)
  // O ?.lida com o caso de não haver match, retornando 0
  return str.match(/[aeiou]/gi)?.length || 0; // [cite: 32]
}

/**
 * 5. SwapCase: Troque maiúsculas por minúsculas e vice-versa.
 * @param {string} str A frase ou palavra a ser invertida em maiúscula e minúscula.
 * @returns {string} Frase ou palavra.
 */
function SwapCase(str) {
  return str.split('').map(char => {
    if (char === char.toUpperCase() && char.toLowerCase() !== char.toUpperCase()) {
      return char.toLowerCase();
    } else {
      return char.toUpperCase();
    }
  }).join('');
}

/**
 * 6. IsPalindrome: Verifica se a string é um palíndromo (lê-se igual de trás para frente), ignorando pontuação e espaços.
 * @param {string} str A palavra a ser verificada.
 * @returns {boolean} True ou false.
 */
function IsPalindrome(str) {
  // 1. Limpa a string (remove não-alfanuméricos e torna minúscula)
  const cleaned = str.replace(/[^a-z0-9]/gi, '').toLowerCase();
  // 2. Compara a string limpa com sua versão invertida
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

/**
 * 7. RepeatLetters: Repita cada letra N vezes.
 * @param {string} l A letra a ser repetida.
 * @param {number} n Quantidade a ser repetida.
 * @returns {number} True ou false.
 */
function RepeatLetters(l, n) {
  let result = '';
  for (const char of l) {
    result += char.repeat(n);
  }
  return result;
}

function askForRepeatLettersInput() {
  rl.question('Digite a string (L): ', (l_input) => {
    rl.question('Digite o número de repetições (N): ', (n_input) => {
      // Converte o segundo input para número
      const n = parseInt(n_input, 10); 
      
      const result = RepeatLetters(l_input, n);

      console.log(`\n✅ Resultado de RepeatLetters para String: "${l_input}" e Repetições: ${n_input}`);
      console.log(`   => ${result}`);

      // Volta ao menu principal após mostrar o resultado
      displayMenu();
      askForMenuChoice();
    });
  });
}

/**
 * 8. StripNonLetters: Remova todos os caracteres que não são letras.
 * @param {string} str Palavra a ser removido carecteres que nao são letras.
 * @returns {string} Palavra sem caracteres que não são letras.
 */
function StripNonLetters(str) {
  // Remove tudo o que não está no range a-z ou A-Z
  return str.replace(/[^a-zA-Z]/g, '');
}

/**
 * 8. FirstUnique: Retorne o primeiro caractere que aparece apenas uma vez na string.
 * @param {string} str Palavra a ser apresentado o primeiro caractere que apareçe somente uma vez.
 * @returns {string} Caractere.
 */
function FirstUnique(str) {
  const charCounts = {};

  // 1. Conta a frequência de todos os caracteres
  for (const char of str) {
    charCounts[char] = (charCounts[char] || 0) + 1;
  }

  // 2. Percorre a string novamente e retorna o primeiro com contagem 1
  for (const char of str) {
    if (charCounts[char] === 1) {
      return char;
    }
  }

  return null; // Caso não encontre
}

/**
 * 8. RLEEncoding: Retorne a compressão RLE: agrupe caracteres repetidos e os substitua por contagem + caractere (ex: "aaabbc" "3a2b1c").
 * @param {string} str Palavra a ser agrupada por caractere com a contagem de aparição.
 * @returns {string} Palavra.
 */
function RLEEncoding(str) {
  if (!str) return '';
  let result = '';
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += count + str[i];
      count = 1;
    }
  }
  return result;
}

/**
 * 8. ReverseWords: Inverta a ordem das palavras em uma frase, mantendo a ordem das letras em cada palavra.
 * @param {string} str Frase a ser invertida.
 * @returns {string} Frase.
 */
function ReverseWords(str) {
  // 1. Divide a string em um array de palavras
  // 2. Inverte a ordem das palavras no array
  // 3. Junta as palavras de volta em uma string
  return str.split(' ').reverse().join(' ');
}

// --- Menu de Interação ---

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function displayMenu() {
  console.log("\n--- Escolha a Função para Testar ---");
  console.log("1: ReverseString (Inverter String)");
  console.log("2: IsEven (Verificar se é Par)");
  console.log("3: LongestWord (Retorna a maior palavra em uma frase)");
  console.log("4: CountVowels (Retorna o número de vogais (a, e, i, o, u) em uma string)");
  console.log("5: SwapCase (Troque maiúsculas por minúsculas e vice-versa.)");
  console.log("6: Palindrome (Verifique se a string é um palíndromo (lê-se igual de trás para frente), ignorando pontuação e espaços)");
  console.log("7: RepeatLetters (Repita cada letra $N$ vezes )");
  console.log("8: StripNonLetters (Remova todos os caracteres que não são letras)");
  console.log("9: FirstUnique (Retorne o primeiro caractere que aparece apenas uma vez na string)");
  console.log("10: RLEEncoding (Implemente a compressão RLE: agrupe caracteres repetidos e os substitua por contagem + caractere)");
  console.log("11: ReverseWords (Inverta a ordem das palavras em uma frase, mantendo a ordem das letras em cada palavra)");
  console.log("0: Sair");
}

function handleChoice(choice) {
  switch (choice.trim()) {
    case '1':
      askForInput('ReverseString', 'Digite a string que você quer inverter: ', ReverseString);
      break;
    case '2':
      askForInput('IsEven', 'Digite o número que você quer verificar: ', (input) => {
        // Converte a entrada para número antes de chamar a função IsEven
        const num = parseFloat(input); 
        return IsEven(num);
      });
      break;
    case '3':
      askForInput('LongestWord', 'Digite a frase que você quer verificar: ', (input) => {
        return LongestWord(input);
      });
      break;
    case '4':
      askForInput('CountVowels', 'Digite a frase ou palavra que você quer verificar: ', (input) => {
        return CountVowels(input);
      });
      break;
    case '5':
      askForInput('SwapCase', 'Digite a frase ou palavra que você deseja alternar entre maiúscula ou minúscula: ', (input) => {
        return SwapCase(input);
      });
      break;
    case '6':
      askForInput('IsPalindrome', 'Digite a palavra que você deseja verficar: ', (input) => {
        return IsPalindrome(input);
      });
      break;
    case '7':
      askForRepeatLettersInput();
      break;
    case '8':
      askForInput('StripNonLetters', 'Digite a palavra que você deseja remover caracteres que não são letras : ', (input) => {
        return StripNonLetters(input);
      });
      break;
    case '9':
      askForInput('FirstUnique', 'Digite a palavra a fim de apresentar o caractere que aparece somente uma vez : ', (input) => {
        return FirstUnique(input);
      });
      break;
    case '10':
      askForInput('RLEEncoding', 'Digite a palavra a fim de apresentar a contagem por caractere : ', (input) => {
        return RLEEncoding(input);
      });
      break;
    case '11':
      askForInput('RLEEncoding', 'Digite a frase a ser invertida : ', (input) => {
        return ReverseWords(input);
      });
      break;
    case '0':
      console.log("Saindo do playground. Até mais!");
      rl.close();
      break;
    default:
      console.log(`Opção inválida: ${choice}. Por favor, escolha 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 ou 0.`);
      displayMenu();
      askForMenuChoice();
      break;
  }
}

function askForInput(funcName, prompt, callback) {
  rl.question(prompt, (input) => {
    const result = callback(input);
    
    console.log(`\n✅ Resultado de ${funcName} para "${input}":`);
    console.log(`   => ${result}`);

    // Volta ao menu principal após mostrar o resultado
    displayMenu();
    askForMenuChoice();
  });
}

function askForMenuChoice() {
  rl.question('Escolha uma opção (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 ou 0 para Sair): ', handleChoice);
}

// --- Início da Execução ---
displayMenu();
askForMenuChoice();
