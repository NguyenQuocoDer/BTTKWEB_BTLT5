function HinhTru(radius, height) {
  this.radius = radius;
  this.height = height;
  this.V = function(){
    let V = Math.PI * Math.pow(this.radius,2) * this.height;
    document.writeln("Thể tích hình trụ là: " + V);
  }
}

let ht1 = new HinhTru(10,15);
ht1.V();

ht1.height = 30;
ht1.V();
