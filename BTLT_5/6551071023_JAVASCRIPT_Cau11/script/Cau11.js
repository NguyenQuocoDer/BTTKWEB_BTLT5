function daoNguocSo(n) {
  const soDao = n.toString().split('').reverse().join('');
  return parseInt(soDao); 
}

const soBanDau = 654321;
const ketQua = daoNguocSo(soBanDau);

console.log("Số ban đầu:", soBanDau);
console.log("Số sau khi đảo ngược:", ketQua);

document.write("Số ban đầu: " + soBanDau + "<br>");
document.write("Số sau khi đảo ngược: " + ketQua);
