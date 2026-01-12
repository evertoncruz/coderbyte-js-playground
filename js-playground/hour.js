// hour.js

const readline = require('readline');

// --- Funções para Teste ---

/**
 * 1. HHMmToMinutes: Converta um horário no formato "HH:MM" para o total de minutos desde a meia-noite.
 * @param {string} timeStr String contendo hora e minuto.
 * @returns {number} Total de minutos.
 */
function HHMmToMinutes(timeStr) {
  const [h, m] = timeStr.split(':').map(Number);
  return (h * 60) + m;
}

/**
 * 2. MinutesToHHMM: Converta um total de minutos desde a meia-noite de volta para o formato "HH:MM".
 * @param {number} totalMinutes O valor total de minuntos.
 * @returns {string} String contendo HH:MM.
 */
function MinutesToHHMM(totalMinutes) {
  // Garantir que a hora seja 0-23
  const hours = Math.floor(totalMinutes / 60) % 24; 
  const minutes = totalMinutes % 60;

  // Usa padStart para formatar com zero à esquerda (ex: 09)
  const formattedHours = String(hours).padStart(2, '0');
  const formattedMinutes = String(minutes).padStart(2, '0');

  return `${formattedHours}:${formattedMinutes}`;
}

/**
 * 3. MinTimeDifference: Calcule a menor diferença de tempo (em minutos) entre quaisquer dois horários em um array.
 * @param {Array} arr O array de string com HH:MM.
 * @returns {number} Menor diferença de horários em minutos.
 */
function MinTimeDifference(times) {
  // 1. Converter todos os horários para minutos [cite: 30]
  const minutesArr = times.map(HHMmToMinutes);

  // 2. Ordenar os minutos [cite: 30]
  minutesArr.sort((a, b) => a - b);

  let minDiff = Infinity;
  const totalDayMinutes = 24 * 60;

  // 3. Comparar a diferença entre horários adjacentes
  for (let i = 1; i < minutesArr.length; i++) {
    minDiff = Math.min(minDiff, minutesArr[i] - minutesArr[i - 1]);
  }

  // 4. Considerar a diferença "cíclica" (último horário até o primeiro no dia seguinte) [cite: 30]
  const cyclicDiff = (minutesArr[0] + totalDayMinutes) - minutesArr[minutesArr.length - 1];
  minDiff = Math.min(minDiff, cyclicDiff);

  return minDiff;
}

/**
 * 4. SortTimes: Ordene um array de horários no formato "HH:MM".
 * @param {Array} arr Array de string com horarios.
 * @returns {Array} Array com horarios ordenados.
 */
function SortTimes(times) {
  // Usa a função de conversão para comparar os horários como números
  return times.sort((a, b) => HHMmToMinutes(a) - HHMmToMinutes(b));
}

/**
 * 5. AddMinutes: Adicione $N$ minutos a um horário no formato "HH:MM".
 * @param {string} timeStr String de horário no formato "HH:MM".
 * @param {number} minutesToAdd Minutos a ser adicionado.
 * @returns {string} Com horário no formato "HH:MM".
 */
function AddMinutes(timeStr, minutesToAdd) {
  const totalMinutes = HHMmToMinutes(timeStr) + minutesToAdd;
  return MinutesToHHMM(totalMinutes);
}

/**
 * 6. SubtractMinutes: Subtraia $N$ minutos de um horário no formato "HH:MM".
 * @param {string} timeStr String de horário no formato "HH:MM".
 * @param {number} minutesToSubtract Minutos a ser adicionado.
 * @returns {string} Horário no formato "HH:MM".
 */
function SubtractMinutes(timeStr, minutesToSubtract) {
  let totalMinutes = HHMmToMinutes(timeStr) - minutesToSubtract;
  const totalDayMinutes = 24 * 60;

  // Garante que o resultado seja positivo (cíclico)
  if (totalMinutes < 0) {
    totalMinutes = (totalMinutes % totalDayMinutes) + totalDayMinutes;
  }
  
  return MinutesToHHMM(totalMinutes);
}

/**
 * 7. NormalizeTime: Normalize um total de minutos para um horário de 24h, garantindo que 1500 minutos, por exemplo, voltem para um horário válido.
 * @param {number} totalMinutes Total de minutos.
 * @returns {string} Horario no formato "HH:MM".
 */
function NormalizeTime(totalMinutes) {
  const totalDayMinutes = 24 * 60;
  // O operador % (módulo) garante que o tempo se repita a cada 1440 minutos
  const normalizedMinutes = totalMinutes % totalDayMinutes;
  
  return MinutesToHHMM(normalizedMinutes);
}

/**
 * 8. CompareTimes: Compare se o horário $A$ é anterior, igual ou posterior ao horário $B$.
 * @param {string} timeA Horário no formato "HH:MM".
 * @param {string} timeB Horário no formato "HH:MM".
 * @returns {number}} Anterior (-1) / Posterior (1).
 */
function CompareTimes(timeA, timeB) {
  const minutesA = HHMmToMinutes(timeA);
  const minutesB = HHMmToMinutes(timeB);

  if (minutesA < minutesB) return -1; // A é anterior
  if (minutesA > minutesB) return 1;  // A é posterior
  return 0; // São iguais
}

/**
 * 9. ValidateRange: Verifique se um horário está dentro de um intervalo (inclusivo).
 * @param {string} timeToCheck Horário a ser checado.
 * @param {string} startTime Horário inicial.
 * @param {string} endTime Horário final.
 * @returns {boolean} Se esta contido no intervalo.
 */
function ValidateRange(timeToCheck, startTime, endTime) {
  const checkMins = HHMmToMinutes(timeToCheck);
  const startMins = HHMmToMinutes(startTime);
  const endMins = HHMmToMinutes(endTime);

  // Considera o caso de o intervalo passar pela meia-noite
  if (startMins <= endMins) {
    // Caso normal (ex: 10:00 a 14:00)
    return checkMins >= startMins && checkMins <= endMins;
  } else {
    // Caso atravessa meia-noite (ex: 22:00 a 02:00)
    return checkMins >= startMins || checkMins <= endMins;
  }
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
 * 10. CheckOverlap: Conte quantos intervalos de tempo em um array se cruzam com um intervalo de tempo de referência.
 * @param {Array} intervalA Intervalo A.
 * @param {Array} intervalB Intervalo B.
 * @returns {Array} Array rotacionado.
 */
function CheckOverlap(intervalA, intervalB) {
  const [startA, endA] = intervalA.map(HHMmToMinutes);
  const [startB, endB] = intervalB.map(HHMmToMinutes);

  // Dois intervalos [A_start, A_end] e [B_start, B_end] se cruzam se:
  // A_start < B_end E B_start < A_end
  return startA < endB && startB < endA;
}

function CountOverlaps(intervals, referenceInterval) {
  let count = 0;
  for (const interval of intervals) {
    if (CheckOverlap(interval, referenceInterval)) {
      count++;
    }
  }
  return count;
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
  console.log("1: HHMmToMinutes (Converta um horário no formato 'HH:MM' para o total de minutos desde a meia-noite)");
  console.log("2: MinutesToHHMM (Converta um total de minutos desde a meia-noite de volta para o formato 'HH:MM')");
  console.log("3: MinTimeDifference CCalcule a menor diferença de tempo (em minutos) entre quaisquer dois horários em um array)");
  console.log("4: SortTimes (Ordene um array de horários no formato 'HH:MM')");
  console.log("5: AddMinutes: Adicione $N$ minutos a um horário no formato 'HH:MM')");
  console.log("6: SubtractMinutes: Subtraia $N$ minutos a um horário no formato 'HH:MM')");
  console.log("7: NormalizeTime (Normalize um total de minutos para um horário de 24h, garantindo que 1500 minutos, por exemplo, voltem para um horário válido)");
  console.log("8: CompareTimes (Compare se o horário $A$ é anterior, igual ou posterior ao horário $B$)");
  console.log("9: ValidateRange (Verifique se um horário está dentro de um intervalo (inclusivo))");
  console.log("10: CheckOverlap (Conte quantos intervalos de tempo em um array se cruzam com um intervalo de tempo de referência)");
  console.log("0: Sair");
}

function ConvertStringToArray(input) {
  return input.split(',');
}

function handleChoice(choice) {
  switch (choice.trim()) {
    case '1':
      askForInput('HHMmToMinutes', 'Informe a string contendo hora e minutos (HH:MM): ', (input) => {
        return HHMmToMinutes(input); 
      });
      break;
    case '2':
      askForInput('MinutesToHHMM', 'Informe o taotal de minutos: ', (input) => {
        return MinutesToHHMM(input);
      });
      break;
    case '3':
      askForInput('MinTimeDifference', 'Informe o array de string com horarios: ', (input) => {
        const convertedInput = ConvertStringToArray(input);
        return MinTimeDifference(convertedInput);
      });
      break;
    case '4':
      askForInput('SortTimes', 'Informe o array de horários no formato "HH:MM": ', (input) => {
        const convertedInput = ConvertStringToArray(input);
        return SortTimes(convertedInput);
      });
      break;
    case '5':
      askForInput('AddMinutes', 'Informe o array a ser ordenado de forma crescente: ', (input) => {
        return AddMinutes(input);
      });
      break;
    case '6':
      askForInput('SubtractMinutes', 'Informe o array a ser ordenado de forma decrescente: ', (input) => {
        return SubtractMinutes(input);
      });
      break;
    case '7':
      askForInput('NormalizeTime', 'Informe o total de minutos a ser convertido: ', (input) => {
        return NormalizeTime(input);
      });
      break;
    case '8':
      askForInput('CompareTimes', 'Informe o array a ser retornado valores ímpares: ', (input) => {
        return CompareTimes(input);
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
    // const inputConverted = ConvertStringToArray(input);
    const result = callback(input);
    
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
