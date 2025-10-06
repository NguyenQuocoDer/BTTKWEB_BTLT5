function tinhMu(b, n) {
  let ketQua = 1;
  for (let i = 1; i <= n; i++) {
    ketQua *= b; // nhân lặp lại n lần
  }
  return ketQua;
}

const b = 2;
const n = 5;
const ketQua = tinhMu(b, n);

console.log(`${b}^${n} = ${ketQua}`);
document.write(`${b}<sup>${n}</sup> = ${ketQua}`);
