const logItems = function(array) {
  for (let i = 0; i < array.length; i += 1) {
    console.log(`${i + 1} - ${array[i]}`);
  }
};

logItems(['Mango', 'Poly', 'Ajax']);





const words = 'i like discord'
const calculateEngravingPrice = function(message, pricePerWord) {
  const words = message.split(' ');
  return words.length * pricePerWord;
};

console.log(calculateEngravingPrice(words, 10));



const findLongestWord = function(string) {
const words = string.split(' ');
let longestWord = words[0];

for (const word of words) {
  if (word.length > longestWord.length) {
     longestWord = word;
  }
}

return longestWord;
};
console.log(findLongestWord("i like discord"));




const formatString = function(string) {
  if (string.length <= 40) {
    return string;
  }

  return string.slice(0, 40) + '...';
};
console.log(formatString('Curabitur ligula sapien, tincidunt non.'));



const checkForSpam = function(message) {
  const lowerCaseMessage = message.toLowerCase();

  return lowerCaseMessage.includes('spam') || lowerCaseMessage.includes('sale');
};
console.log(checkForSpam('Get best SALE offers now!')); // true







let input;
const numbers = [];
let total = 0;

while (true) {
  input = prompt('Будь ласка, введіть число:');

  if (input === null) {
    break;
  }

  const value = Number(input);

  if (Number.isNaN(value)) {
    alert('Було введено не число, попробуйте ще раз');
    continue;
  }

  numbers.push(value);
}

if (numbers.length > 0) {
  for (const number of numbers) {
    total += number;
  }
  console.log(`Загальна сума чисел дорівнює ${total}`);
} else {
  console.log('Масив порожній.');
}