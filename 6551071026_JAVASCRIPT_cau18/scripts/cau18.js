function tinhGiaiThua(n){
    n = Math.floor(Math.abs(n))
    if(n === 0 || n === 1) return 1
    let ketQua = 1
    for(let i = 2; i <= n; i++){
        ketQua *= i
    }
    return ketQua
}
let n = parseInt(prompt("Nhập số nguyên dương n:"))
if(isNaN(n) || n < 0){
    document.write("Vui lòng nhập số nguyên dương!")
    alert("Vui lòng nhập số nguyên dương!")
    console.log("Vui lòng nhập số nguyên dương!")
} else {
    let ketQua = tinhGiaiThua(n)
    document.write("Giai thừa của " + n + " là " + ketQua)
    alert("Giai thừa của " + n + " là " + ketQua)
    console.log("Giai thừa của", n, "là", ketQua)
}
