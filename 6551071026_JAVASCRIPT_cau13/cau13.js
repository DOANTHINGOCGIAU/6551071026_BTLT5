 function soNguyenTo(a){
     if(a<2){
        return false;
    }else{
        for(var i=2;i<=Math.sqrt(a);i++){
            if(a%i===0)
            return false;
            }
            return true;
         }
        }
let n = parseInt(prompt("Nhập số nguyên dương n:"));
let ketQua = "";

if (isNaN(n) || n <= 0) {
    ketQua = "Vui lòng nhập số nguyên dương!";
} else {
    ketQua = "Các số nguyên tố nhỏ hơn " + n + " là: ";
    for (let i = 2; i < n; i++) {
        if (soNguyenTo(i)) {
            ketQua += i + " ";
        }
    }
}
document.write("<h3>Kết quả :</h3>" + ketQua + "<br><br>");
alert("Kết quả : " + ketQua);
console.log("Kết quả : " + ketQua);    