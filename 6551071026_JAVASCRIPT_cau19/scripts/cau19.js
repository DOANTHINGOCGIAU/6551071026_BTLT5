function tinhLaiSuatDon(tienGoc, laiSuat, soNam){
    let tongTien = tienGoc * (1 + (laiSuat / 100) * soNam)
    tongTien = Math.round(tongTien * 100) / 100
    return tongTien
}
let tienGoc = parseFloat(prompt("Nhập số tiền gốc:"))
let laiSuat = parseFloat(prompt("Nhập lãi suất hàng năm (%):"))
let soNam = parseInt(prompt("Nhập số năm đầu tư:"))
if(isNaN(tienGoc) || tienGoc <= 0 || 
   isNaN(laiSuat) || laiSuat < 0 || 
   isNaN(soNam) || soNam < 0){
    document.write("Vui lòng nhập giá trị hợp lệ!")
    alert("Vui lòng nhập giá trị hợp lệ!")
    console.log("Vui lòng nhập giá trị hợp lệ!")
} else {
    let tongTien = tinhLaiSuatDon(tienGoc, laiSuat, soNam)
    document.write("Số tiền gốc: " + tienGoc + "<br>")
    document.write("Lãi suất hàng năm: " + laiSuat + "%<br>")
    document.write("Số năm đầu tư: " + soNam + "<br>")
    document.write("Tổng số tiền sau " + soNam + " năm là: " + tongTien + "<br>")
    alert("Tổng số tiền sau " + soNam + " năm là: " + tongTien)
    console.log("Tổng số tiền sau", soNam, "năm là:", tongTien)
}

