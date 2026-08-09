let name = 'hello';

let name2 = name;

name2 = 'world';

console.log(name);
console.log(name2);

console.log(`hello, ${name}!`);

console.log(name[0].includes('h'));

const str1 = new String('hello-world-test-test-test-test');
console.log(str1.search('e'));

console.log(str1.toUpperCase().toLowerCase().indexOf('e'));


console.log(`${str1[0].toUpperCase()}${str1.slice(1, str1.length)}`);

let stringMain = str1.split('-')[1];

console.log(`${stringMain[0].toUpperCase()}${stringMain.slice(1, stringMain.length)}`);

const otpVal = Math.round(Math.random()*10000).toString().padStart(4, '0');

console.log(otpVal);

function generateOtp() {
  const array = new Uint32Array(1);
  crypto.getRandomValues(array);
  return (array[0] % 10000).toString().padStart(4, "0");
}
console.log(generateOtp());