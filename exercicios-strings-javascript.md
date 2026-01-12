# Exercícios de Manipulação de Strings em JavaScript

## 1. Reverse String
Inverte os caracteres de uma string.

```javascript
function ReverseString(str) {
  return str.split('').reverse().join('');
}
```

**Passo a passo:**
- `.split('')`: Transforma a string em um array de caracteres individuais.
- `.reverse()`: Inverte a ordem dos elementos.
- `.join('')`: Une os caracteres novamente em uma string.

---

## 2. Longest Word
Retorna a maior palavra em uma frase, ignorando pontuações.

```javascript
function LongestWord(s) {
  return s.match(/[a-z0-9]+/gi).sort((a, b) => b.length - a.length)[0];
}
```

**Passo a passo:**
- Extrai apenas letras e números.
- Ordena da maior para a menor palavra.
- Retorna a maior palavra.

---

## 3. Count Vowels
Conta o número de vogais.

```javascript
function CountVowels(str) {
  return str.match(/[aeiou]/gi)?.length || 0;
}
```

---

## 4. Swap Case
Troca letras maiúsculas por minúsculas e vice-versa.

```javascript
function SwapCase(str) {
  return str
    .split('')
    .map(char =>
      char === char.toUpperCase() && char.toLowerCase() !== char.toUpperCase()
        ? char.toLowerCase()
        : char.toUpperCase()
    )
    .join('');
}
```

---

## 5. Is Palindrome
Verifica se a string é um palíndromo.

```javascript
function IsPalindrome(str) {
  const cleaned = str.replace(/[^a-z0-9]/gi, '').toLowerCase();
  return cleaned === cleaned.split('').reverse().join('');
}
```

---

## 6. Repeat Letters
Repete cada letra N vezes.

```javascript
function RepeatLetters(str, N = 3) {
  return [...str].map(c => c.repeat(N)).join('');
}
```

---

## 7. Strip Non-Letters
Remove tudo o que não for letra.

```javascript
function StripNonLetters(str) {
  return str.replace(/[^a-zA-Z]/g, '');
}
```

---

## 8. First Unique
Encontra o primeiro caractere que não se repete.

```javascript
function FirstUnique(str) {
  const map = {};
  for (const c of str) map[c] = (map[c] || 0) + 1;
  return [...str].find(c => map[c] === 1) || null;
}
```

---

## 9. RLE Encoding
Compressão simples de dados.

```javascript
function RLEEncoding(str) {
  if (!str) return '';
  let res = '', count = 1;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) count++;
    else {
      res += count + str[i];
      count = 1;
    }
  }
  return res;
}
```

---

## 10. Reverse Words
Inverte a ordem das palavras.

```javascript
function ReverseWords(str) {
  return str.split(' ').reverse().join(' ');
}
```
