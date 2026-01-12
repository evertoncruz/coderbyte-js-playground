// array.js

const readline = require('readline');

// --- Funções para Teste ---

/**
 * 1. CountKeys: Conte o número de chaves (propriedades) em um objeto.
 * @param {object} obj Objeto a ter propriedades contadas.
 * @returns {number} Quantidade de propriedades.
 */
function CountKeys(obj) {
  return Object.keys(obj).length;
}

/**
 * 2. SumNumericValues: Some apenas os valores que são do tipo numérico no objeto.
 * @param {object} obj Objeto para soma de valores do tipo númericos.
 * @returns {number} Quantidades de valores númericos.
 */
function SumNumericValues(obj) {
  let sum = 0;
  for (const value of Object.values(obj)) {
    if (typeof value === 'number') {
      sum += value;
    }
  }
  return sum;
}

/**
 * 3. InvertObject: Inverta as chaves e valores (ex: {a: 1} -> {1: 'a'}).
 * @param {object} obj Objeto a ter chaves e valores invertidos.
 * @returns {number} Objeto com chaves e valores invertidos.
 */
function InvertObject(obj) {
  const inverted = {};
  for (const key in obj) {
    // Atenção: Se houver valores duplicados, o último irá sobrescrever o anterior.
    inverted[obj[key]] = key;
  }
  return inverted;
}

/**
 * 4. MergeObjects: Mescle dois ou mais objetos, onde as chaves do último objeto sobrescrevem as anteriores.
 * @param {object} obj1 Objeto um a ser mesclado.
 * @param {object} obj2 Objeto dois a ser mesclado.
 * @returns {object} Objeto com valores mesclados.
 */
function MergeObjects(obj1, obj2) {
  // Usa o spread operator para mesclar. obj2 sobrescreve obj1.
  return {...obj1, ...obj2};
}

function askForMergeObjectsInput() {
  rl.question('Informe o objeto 1: ', (obj1_input) => {
    rl.question('Informe o objeto 2: ', (obj2_input) => {
      const obj1Converted = ConvertStringToObject(obj1_input);
      const obj2Converted = ConvertStringToObject(obj2_input);
      const result = MergeObjects(obj1Converted, obj2Converted);

      // console.log(`\n✅ Resultado de MergeObjects: "${obj1Converted}" - "${obj2Converted}" => ${result}`);
      console.log("\n✅ Resultado de MergeObjects: ", obj1Converted, " -- ", obj2Converted, " => ", result );

      // Volta ao menu principal após mostrar o resultado
      displayMenu();
      askForMenuChoice();
    });
  });
}

/**
 * 5. MostFrequentValue: Encontre o valor que mais se repete no objeto (em seus valores).
 * @param {object} obj Objeto a ser encontrado o valor que mais se repete.
 * @returns {string} Valor que mais se repete no objeto.
 */
function MostFrequentValue(obj) {
  const valueCounts = {};
  let maxCount = 0;
  let mostFrequent = null;

  for (const value of Object.values(obj)) {
    valueCounts[value] = (valueCounts[value] || 0) + 1;
    if (valueCounts[value] > maxCount) {
      maxCount = valueCounts[value];
      mostFrequent = value;
    }
  }
  return mostFrequent;
}

/**
 * 6. ObjectToArray: Converta o objeto em um array de pares [[chave, valor], ...].
 * @param {object} obj Objeto a ser convertido.
 * @returns {Array} Array convertido.
 */
function ObjectToArray(obj) {
  return Object.entries(obj);
}

/**
 * 7. ArrayToObject: Converta um array de pares [[chave, valor], ...] de volta para um objeto.
 * @param {Array} arr Array a ser convertido.
 * @returns {object} Objeto convertido.
 */
function ArrayToObject(arr) {
  // Usa o construtor Object.fromEntries, que recebe um iterável de pares [key, value]
  return Object.fromEntries(arr);
}

/**
 * 8. DeepClone: Crie uma cópia profunda do objeto, garantindo que objetos e arrays aninhados também sejam copiados.
 * @param {object} obj Objeto a ser clonado.
 * @returns {object} Objeto clonado.
 */
function DeepClone(obj) {
  // Solução simples e rápida que funciona para objetos aninhados, arrays, números e strings, 
  // mas falha com funções, datas, ou outros tipos especiais.
  return JSON.parse(JSON.stringify(obj)); // [cite: 30] 
  
  // Para solução robusta: usar uma função de clonagem recursiva ou biblioteca (ex: Lodash cloneDeep).
}

/**
 * 9. FindKeyByValue: Localize e retorne a chave associada a um determinado valor.
 * @param {object} obj Objeto a ser encontrado interseções.
 * @param {string} targetValue Valor a ser encontrado.
 * @returns {string} Valor encontrado.
 */
function FindKeyByValue(obj, targetValue) {
    console.log('TARGET ::::::', targetValue);

  Object.keys(obj).find(key => {
    console.log('KEY ::::::', obj[key]);
    console.log('KEY BOOLEAN ::::::', obj[key] === targetValue);
    obj[key] === targetValue
  })
  return Object.keys(obj).find(key => obj[key] === targetValue);
}

function askForFindKeyByValueInput() {
  rl.question('Informe o objeto a ser encontrado a chave: ', (obj_input) => {
    rl.question('Informe o valor a ser referenciado na chave: ', (value_input) => {
      const inputConverted = ConvertStringToObject(obj_input);
      const result = FindKeyByValue(inputConverted, value_input);

      console.log("\n✅ Resultado de FindKeyByValue para o Objeto: ", inputConverted);
      console.log(`   => ${result}`);

      // Volta ao menu principal após mostrar o resultado
      displayMenu();
      askForMenuChoice();
    });
  });
}

/**
 * 10. NestedKeyCheck: Verifique a existência de uma chave interna (aninhada) em um objeto.
 * @param {object} obj Objeto a ser verificado.
 * @param {string} keyPath Caminho da propriedade.
 * @returns {string} Propriedade.
 */
function NestedKeyCheck(obj, keyPath) {
  // Exemplo: keyPath = 'user.address.street'
  const keys = keyPath.split('.');
  
  // O encadeamento opcional (?) permite acessar propriedades sem erros se uma intermediária for nula/undefined
  return keys.reduce((currentObj, key) => currentObj?.[key], obj) !== undefined;
}

function askForNestedKeyCheckInput() {
  rl.question('Informe o objeto a ser encontrado o aninhamento: ', (obj_input) => {
    rl.question('Informe o caminho para a busca: ', (path_input) => {
      const inputConverted = ConvertStringToObject(obj_input);
      const result = NestedKeyCheck(inputConverted, path_input);

      console.log("\n✅ Resultado de FindKeyByValue para o Objeto: ", inputConverted);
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
  console.log("1: CountKeys (Conte o número de chaves (propriedades) em um objeto)");
  console.log("2: SumNumericValues (Some apenas os valores que são do tipo numérico no objeto)");
  console.log("3: InvertObject (Inverta as chaves e valores (ex: {a: 1} -> {1: 'a'}))");
  console.log("4: MergeObjects (Mescle dois ou mais objetos, onde as chaves do último objeto sobrescrevem as anteriores)");
  console.log("5: MostFrequentValue (Encontre o valor que mais se repete no objeto (em seus valores))");
  console.log("6: ObjectToArray Converta o objeto em um array de pares [[chave, valor], ...])");
  console.log("7: ArrayToObject (Converta um array de pares [[chave, valor], ...] de volta para um objeto)");
  console.log("8: DeepClone (Crie uma cópia profunda do objeto, garantindo que objetos e arrays aninhados também sejam copiados)");
  console.log("9: FindKeyByValue (Localize e retorne a chave associada a um determinado valor)");
  console.log("10: NestedKeyCheck (Verifique a existência de uma chave interna (aninhada) em um objeto)");
  console.log("0: Sair");
}

function ConvertStringToObject(str) {
  // 1. Pré-Sanitização de Valores:
  // Remove quebras de linha/tabulações que podem quebrar o JSON.parse.
  let jsonString = str.replace(/[\n\t\r]/g, '');

  // 2. Sanitização de Chaves: 
  // Envolve em aspas duplas:
  //   a) Chaves que são identificadores simples (letras, números, _) e não estão entre aspas.
  //   Ex: {everton: 1}  ->  {"everton": 1}
  jsonString = jsonString.replace(/([a-zA-Z0-9_]+):/g, '"$1":');

  // 3. Sanitização de Chaves já Quotadas com Aspas Simples:
  // Converte chaves que já estão entre aspas simples para aspas duplas.
  //   Ex: {'everton': 1}  ->  {"everton": 1}
  jsonString = jsonString.replace(/'([a-zA-Z0-9_]+)'\s*:/g, '"$1":');

  // 4. Sanitização de Aspas Simples em Valores:
  // Converte todas as aspas simples restantes para aspas duplas. 
  // Isso é seguro porque, após os passos 2 e 3, quaisquer aspas simples 
  // que restarem devem ser delimitadores de valores de string.
  //   Ex: "dudu": 'dudu'  ->  "dudu": "dudu"
  jsonString = jsonString.replace(/'/g, '"');

  // 5. Conversão Final para Objeto
  try {
    return JSON.parse(jsonString);
  } catch (e) {
    console.error("Erro ao analisar a string. O formato é inválido, mesmo após a sanitização.", e);
    console.error("String que falhou no JSON.parse:", jsonString);
    return null;
  }
}

function handleChoice(choice) {
  switch (choice.trim()) {
    case '1':
      askForInput('CountKeys', 'Conte o número de chaves (propriedades) em um objeto: ', (input) => {
        return CountKeys(input); 
      });
      break;
    case '2':
      askForInput('SumNumericValues', 'Informe o objeto para soma de valores númericos: ', (input) => {
        return SumNumericValues(input);
      });
      break;
    case '3':
      askForInput('InvertObject', 'Informe o objeto para inversão de chaves e valores: ', (input) => {
        return InvertObject(input);
      });
      break;
    case '4':
      askForMergeObjectsInput();
      break;
    case '5':
      askForInput('MostFrequentValue', 'Informe o array a ser ordenado de forma crescente: ', (input) => {
        return MostFrequentValue(input);
      });
      break;
    case '6':
      askForInput('ObjectToArray', 'Informe o objeto que deseja converter em array: ', (input) => {
        return ObjectToArray(input);
      });
      break;
    case '7':
      askForInput('ArrayToObject', 'Informe o array que deseja converter em objeto: ', (input) => {
        return ArrayToObject(input);
      });
      break;
    case '8':
      askForInput('DeepClone', 'Informe o objeto a ser clonado profundamente: ', (input) => {
        return DeepClone(input);
      });
      break;
    case '9':
      askForFindKeyByValueInput();
      break;
    case '10': 
      askForNestedKeyCheckInput();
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
    const inputConverted = ConvertStringToObject(input);
    console.log('INPUT CONVERTED:::', inputConverted);
    const result = callback(inputConverted);
    
    console.log(`\n✅ Resultado de ${funcName} para: `, inputConverted);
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
