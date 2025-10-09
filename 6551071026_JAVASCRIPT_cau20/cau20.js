let now = new Date()
let ngay = now.getDate()
let thang = now.getMonth() + 1
let nam = now.getFullYear()
let gio = now.getHours()
let phut = now.getMinutes()
let giay = now.getSeconds()

alert("Ngày: " + ngay + "/" + thang + "/" + nam + " Giờ: " + gio + ":" + phut + ":" + giay)
