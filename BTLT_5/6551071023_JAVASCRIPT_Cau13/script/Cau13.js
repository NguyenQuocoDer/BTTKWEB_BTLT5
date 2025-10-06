function laSoNguyenTo(x) {
  if (x < 2) return false; 
  for (let i = 2; i <= Math.sqrt(x); i++) {
    if (x % i === 0) return false; 
  }
  return true; 
}

function lietKeNguyenTo(n) {
  let ketQua = [];
  for (let i = 2; i < n; i++) {
    if (laSoNguyenTo(i)) ketQua.push(i);
  }
  return ketQua;
}

const n = 30; 
const cacSoNguyenTo = lietKeNguyenTo(n);

console.log(`Các số nguyên tố nhỏ hơn ${n}:`, cacSoNguyenTo);

document.write(`Các số nguyên tố nhỏ hơn ${n}: ${cacSoNguyenTo.join(', ')}`);
