function nhiPhanSangThapPhan(soNhiPhan){
    let ketQua = 0
    let phan = soNhiPhan.split(".")
    let phanNguyen = phan[0]
    let phanThap = phan[1] || ""
    for(let i = 0; i < phanNguyen.length; i++){
        let bit = parseInt(phanNguyen[i])
        if(bit !== 0 && bit !== 1) return null
        ketQua += bit * Math.pow(2, phanNguyen.length - i - 1)
    }
    for(let i = 0; i < phanThap.length; i++){
        let bit = parseInt(phanThap[i])
        if(bit !== 0 && bit !== 1) return null
        ketQua += bit * Math.pow(2, -(i + 1))
    }

    return ketQua
}
let soNhiPhan = prompt("Nhập số nhị phân (có thể có phần thập phân):")
let ketQuaThapPhan = nhiPhanSangThapPhan(soNhiPhan)
if(ketQuaThapPhan === null){
    document.write("Nhập không hợp lệ! Chỉ dùng 0 và 1.")
    alert("Nhập không hợp lệ! Chỉ dùng 0 và 1.")
    console.log("Nhập không hợp lệ!")
} else {
    document.write("Nhị phân: " + soNhiPhan + "<br>")
    document.write("Thập phân: " + ketQuaThapPhan + "<br>")
    alert("Nhị phân: " + soNhiPhan + "\nThập phân: " + ketQuaThapPhan)
    console.log("Nhị phân:", soNhiPhan, "Thập phân:", ketQuaThapPhan)
}
