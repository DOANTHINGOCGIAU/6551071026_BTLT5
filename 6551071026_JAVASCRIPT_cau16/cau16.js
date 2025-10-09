let HinhTru = {
    radius: 10,
    height: 15
};

let theTich = Math.PI * Math.pow(HinhTru.radius, 2) * HinhTru.height;

document.write("<h3>Thể tích hình trụ:</h3>");
document.write("Thể tích = " + theTich.toFixed(2) + "<br>");
alert("Thể tích hình trụ = " + theTich.toFixed(2));
console.log("Thể tích hình trụ =", theTich.toFixed(2));

HinhTru.height = 30;
let dienTichToanPhan = 2 * Math.PI * HinhTru.radius * (HinhTru.radius + HinhTru.height);

document.write("<h3>Chiều cao mới: " + HinhTru.height + "</h3>");
document.write("Diện tích toàn phần = " + dienTichToanPhan.toFixed(2) + "<br>");
alert("Diện tích toàn phần (h = 30) = " + dienTichToanPhan.toFixed(2));
console.log("Diện tích toàn phần (h = 30) =", dienTichToanPhan.toFixed(2));
