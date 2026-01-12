// array.js

const readline = require('readline');

// --- Funções para Teste ---

/**
 * 1. SumArray: Some todos os valores numéricos em um array.
 * @param {Array} arr O array a ter valores somados.
 * @returns {number} Soma dos valores.
 */
function SumArray(arr) {
  return arr.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
}

/**
 * 2. MaxValue: Encontre o maior valor no array.
 * @param {Array} arr O array a ser verificado o maior valor.
 * @returns {number} Maior valor encontrado.
 */
function MaxValue(arr) {
  return Math.max(...arr);
}

/**
 * 3. MinValue: Encontre o menor valor no array.
 * @param {Array} arr O array a ser verificado o menor valor.
 * @returns {number} Menor valor encontrado.
 */
function MinValue(arr) {
  return Math.min(...arr);
}

/**
 * 4. RemoveDuplicates: Elimine valores repetidos, retornando um array de elementos únicos.
 * @param {Array} arr Array a ser removido valores repetidos.
 * @returns {Array} Array de valores únicos.
 */
function RemoveDuplicates(arr) {
  // Usa a estrutura Set, que armazena apenas valores únicos
  console.log('SET:::', new Set(arr));
  return [...new Set(arr)];
}

/**
 * 5. SortASC: Ordene o array em ordem crescente.
 * @param {Array} arr Array a ser ordenado.
 * @returns {Array} Array ordenado em ordem crescente.
 */
function SortASC(arr) {
  // A função de comparação (a - b) garante a ordem numérica crescente
  return arr.sort((a, b) => a - b);
}

/**
 * 6. SortDESC: Ordene o array em ordem decrescente.
 * @param {arr} arr Array a ser ordenado.
 * @returns {Array} Array ordenado em ordem decrescente.
 */
function SortDESC(arr) {
  // A função de comparação (b - a) garante a ordem numérica decrescente
  return arr.sort((a, b) => b - a);
}

/**
 * 7. FilterEven: Filtre e retorne apenas os números pares.
 * @param {Array} arr Array a ser verificado números pares.
 * @returns {Array} Array com valores pares.
 */
function FilterEven(arr) {
  return arr.filter(n => n % 2 === 0);
}

/**
 * 8. FilterOdd: Filtre e retorne apenas os números ímpares.
 * @param {Array} arr Array a ser verificado números ímpares.
 * @returns {Array} Array com valores ímpares.
 */
function FilterOdd(arr) {
  return arr.filter(n => n % 2 !== 0);
}

/**
 * 9. Intersection: Encontre a interseção (elementos comuns) entre dois arrays.
 * @param {Array} arr Array a ser encontrado interseções.
 * @returns {Array} Array com intersecções.
 */
function Intersection(arr1, arr2) {
  // 1. Cria um Set para pesquisa rápida de elementos em arr2
  const set2 = new Set(arr2);
  // 2. Filtra arr1, mantendo apenas elementos presentes em set2
  return arr1.filter(item => set2.has(item)); // [cite: 30]
}

function askForIntersectionInput() {
  rl.question('Informe o array 1: ', (arr_1) => {
    rl.question('Informe o array 2: ', (arr_2) => {
      const arr1Converted = ConvertStringToArray(arr_1);
      const arr2Converted = ConvertStringToArray(arr_2);
      
      const result = Intersection(arr1Converted, arr2Converted);

      console.log(`\n✅ Resultado de Intersection para os Arrays:  "${arr1Converted}" - "${arr2Converted}"`);
      console.log(`   => ${result}`);

      // Volta ao menu principal após mostrar o resultado
      displayMenu();
      askForMenuChoice();
    });
  });
}

/**
 * 10. RotateArray: Rotacione os elementos do array em $N$ posições.
 * @param {Array} arr Array a ser rotacionado.
 * @returns {Array} Array rotacionado.
 */
function RotateArray(arr, positions) {
  const len = arr.length;
  console.log('LEN ::::::', len);
  // A rotação real é o módulo do tamanho do array
  const rotations = positions % len;
  console.log('ROTATIONS :::', rotations)

  // Se N for positivo (rotação para a direita):
  // 1. Remove os últimos 'rotations' elementos e os coloca no início
  const rotatedPart = arr.splice(len - rotations);
  console.log('ROTATE::::::', rotatedPart)
  arr.unshift(...rotatedPart);
  console.log('RESULT ::::::', arr)

  return arr;
}

function askForRotateArrayInput() {
  rl.question('Informe o array: ', (arr_input) => {
    rl.question('Informe o número de posições: ', (n_input) => {
      // Converte o segundo input para número
      const n = parseInt(n_input, 10); 
      const arrConverted = ConvertStringToArray(arr_input);
      
      const result = RotateArray(arrConverted, n);

      console.log(`\n✅ Resultado de RotateArray para Array: "${arrConverted}" e Posições: ${n_input}`);
      console.log(`   => ${result}`);

      // Volta ao menu principal após mostrar o resultado
      displayMenu();
      askForMenuChoice();
    });
  });
}

// --- Menu de Interação ---

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function displayMenu() {
  console.log("\n--- Escolha a Função para Testar ---");
  console.log("1: SumArray (Some todos os valores numéricos em um array)");
  console.log("2: MaxValue (Encontre o maior valor no array)");
  console.log("3: MinValue (Encontre o menor valor no array)");
  console.log("4: RemoveDuplicates (Elimine valores repetidos, retornando um array de elementos únicos)");
  console.log("5: SortASC (Ordene o array em ordem crescente)");
  console.log("6: SortDESC (Ordene o array em ordem decrescente)");
  console.log("7: FilterEven: (Filtre e retorne apenas os números pares)");
  console.log("8: FilterOdd: (Filtre e retorne apenas os números ímpares)");
  console.log("9: Intersection: (Encontre a interseção (elementos comuns) entre dois arrays)");
  console.log("10: RLEEncoding (Implemente a compressão RLE: agrupe caracteres repetidos e os substitua por contagem + caractere)");
  console.log("11: ReverseWords (Inverta a ordem das palavras em uma frase, mantendo a ordem das letras em cada palavra)");
  console.log("0: Sair");
}

function ConvertStringToArray(input) {
  const stringArray = input.split(',');

  // 2. Converte cada elemento (string) para Número e filtra os inválidos
  const numberArray = stringArray
    .map(str => Number(str.trim())) // .trim() remove espaços antes/depois
    .filter(num => !isNaN(num));    // Remove entradas que não são números válidos

  console.log('Array tratado (números):', numberArray);
  return numberArray;
}

function handleChoice(choice) {
  switch (choice.trim()) {
    case '1':
      askForInput('SumArray', 'Informe o array que deseja somar os valores: ', (input) => {
        return SumArray(input); 
      });
      break;
    case '2':
      askForInput('MaxValue', 'Informe o array que deseja verificar o maior valor: ', (input) => {
        return MaxValue(input);
      });
      break;
    case '3':
      askForInput('MinValue', 'Informe o array que deseja verificar o menor valor: ', (input) => {
        return MinValue(input);
      });
      break;
    case '4':
      askForInput('RemoveDuplicates', 'Informe o array a ser removido valores duplicados: ', (input) => {
        return RemoveDuplicates(input);
      });
      break;
    case '5':
      askForInput('SortASC', 'Informe o array a ser ordenado de forma crescente: ', (input) => {
        return SortASC(input);
      });
      break;
    case '6':
      askForInput('SortDESC', 'Informe o array a ser ordenado de forma decrescente: ', (input) => {
        return SortDESC(input);
      });
      break;
    case '7':
      askForInput('FilterEven', 'Informe o array a ser retornado valores pares: ', (input) => {
        return FilterEven(input);
      });
      break;
    case '8':
      askForInput('FilterOdd', 'Informe o array a ser retornado valores ímpares: ', (input) => {
        return FilterOdd(input);
      });
      break;
    case '9':
      askForIntersectionInput();
      break;
    case '10':
      askForRotateArrayInput();
      break;
    case '0':
      console.log("Saindo do playground. Até mais!");
      rl.close();
      break;
    default:
      console.log(`Opção inválida: ${choice}. Por favor, escolha 1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ou 0.`);
      displayMenu();
      askForMenuChoice();
      break;
  }
}

function askForInput(funcName, prompt, callback) {
  rl.question(prompt, (input) => {
    const inputConverted = ConvertStringToArray(input);
    const result = callback(inputConverted);
    
    console.log(`\n✅ Resultado de ${funcName} para: `, input);
    console.log(`   => `, result);

    // Volta ao menu principal após mostrar o resultado
    displayMenu();
    askForMenuChoice();
  });
}

function askForMenuChoice() {
  rl.question('Escolha uma opção (1, 2, 3, 4, 5, 6, 7, 8, 9, 10 ou 0 para Sair): ', handleChoice);
}

// --- Início da Execução ---
displayMenu();
askForMenuChoice();
