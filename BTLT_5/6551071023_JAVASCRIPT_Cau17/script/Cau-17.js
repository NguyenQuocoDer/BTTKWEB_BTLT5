let binaryStr = "1011";
let decimal = 0;

for (let i = 0; i < binaryStr.length; i++) {
  let bit = parseInt(binaryStr[binaryStr.length - 1 - i]);
  decimal += bit * Math.pow(2, i); // dùng Math.pow
}

console.log(decimal);