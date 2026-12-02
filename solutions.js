//1.
function formatBio(name, role, city) {
  return `${name} works as a ${role} in ${city}.`;
}

console.log(formatBio("Tunde", "Backend Developer", "Lagos"));
// "Tunde works as a Backend Developer in Lagos."
//2.
function checkPassFail(score) {
  return score >= 50 ? "Pass" : "Fail";
}

console.log(checkPassFail(50)); // "Pass"
console.log(checkPassFail(49.5)); // "Fail"
//3.
function getShippingCost(weightKg) {
  if (typeof weightKg !== "number" || Number.isNaN(weightKg) || weightKg <= 0) {
    return "Invalid Weight";
  }
  if (weightKg <= 2) return 5;
  if (weightKg <= 10) return 10;
  return 20;
}

console.log(getShippingCost(2)); // 5
console.log(getShippingCost(10)); // 10
console.log(getShippingCost(12)); // 20
console.log(getShippingCost(0)); // "Invalid Weight"
//4.
function buildCountdown(start) {
  if (start < 1) return [];
  const result = [];
  for (let i = start; i >= 1; i--) {
    result.push(i);
  }
  return result;
}

console.log(buildCountdown(5)); // [5, 4, 3, 2, 1]
console.log(buildCountdown(0)); // []
//4.
function countConsonants(text) {
  const consonants = "bcdfghjklmnpqrstvwxyz";
  const lower = text.toLowerCase();
  let count = 0;

  for (let i = 0; i < lower.length; i++) {
    if (consonants.includes(lower[i])) {
      count++;
    }
  }
  return count;
}

console.log(countConsonants("Hello, World!")); // 7
console.log(countConsonants("AEIOU 123!")); // 0

//6.
function averageNumbers(numbers) {
  if (numbers.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum / numbers.length;
}

console.log(averageNumbers([10, 20, 30])); // 20
console.log(averageNumbers([])); // 0
//7.
function findSmallest(numbers) {
  if (numbers.length === 0) return null;
  let smallest = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < smallest) {
      smallest = numbers[i];
    }
  }
  return smallest;
}

console.log(findSmallest([14, 3, 9, 3])); // 3
console.log(findSmallest([])); // null

//8.
function uniqueItems(items) {
  const result = [];
  for (let i = 0; i < items.length; i++) {
    if (!result.includes(items[i])) {
      result.push(items[i]);
    }
  }
  return result;
}

console.log(uniqueItems(["js", "node", "js", "git"])); // ["js", "node", "git"]
console.log(uniqueItems([])); // []

//9.
function summarizeCart(cart) {
  if (cart.length === 0) return null;

  let totalCost = 0;
  let totalUnits = 0;
  let highestItem = cart[0];
  let highestLineTotal = cart[0].price * cart[0].quantity;

  for (let i = 0; i < cart.length; i++) {
    const entry = cart[i];
    const lineTotal = entry.price * entry.quantity;
    totalCost += lineTotal;
    totalUnits += entry.quantity;

    if (lineTotal > highestLineTotal) {
      highestLineTotal = lineTotal;
      highestItem = entry;
    }
  }

  return {
    totalCost,
    mostExpensiveItem: highestItem.item,
    totalUnits,
  };
}

const sampleCart = [
  { item: "USB Cable", price: 10, quantity: 2 },
  { item: "Keyboard", price: 35, quantity: 1 },
];
console.log(summarizeCart(sampleCart));
// { totalCost: 55, mostExpensiveItem: "Keyboard", totalUnits: 3 }

//10.
function findPairIndices(numbers, target) {
  const seen = {};

  for (let i = 0; i < numbers.length; i++) {
    const needed = target - numbers[i];
    if (seen[needed] !== undefined) {
      return [seen[needed], i];
    }
    if (seen[numbers[i]] === undefined) {
      seen[numbers[i]] = i;
    }
  }

  return [];
}

console.log(findPairIndices([4, 7, 2, 11], 9)); // [1, 2]
console.log(findPairIndices([1, 2, 3], 10)); // []