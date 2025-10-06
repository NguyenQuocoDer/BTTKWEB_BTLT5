function tinhLaiSuat() {
    var principal = parseFloat(document.getElementById("principal").value);
    var rate = parseFloat(document.getElementById("rate").value);
    var years = parseInt(document.getElementById("years").value);

    if (isNaN(principal) || isNaN(rate) || isNaN(years) || principal <= 0 || rate <= 0 || years <= 0) {
        document.getElementById("ketqua").innerHTML = "Vui lòng nhập dữ liệu hợp lệ!";
        return;
    }
    var amount = principal * Math.pow(1 + rate / 100, years);

    document.getElementById("ketqua").innerHTML = 
        "Tổng số tiền sau " + years + " năm: " + amount.toFixed(2) + " VND";
}
