var Name = prompt("Nhập họ và tên sinh viên:");
var NumberID = prompt("Nhập mã số sinh viên:");
var Gender = prompt("Nhập giới tính (Nam/Nữ):");
var Student = {
    Name: Name,
    NumberID: NumberID,
    Gender: Gender
};
document.write("<h3>Thông tin sinh viên:</h3>");
document.write("Họ và tên: " + Student.Name + "<br>");
document.write("Mã số sinh viên: " + Student.NumberID + "<br>");
document.write("Giới tính: " + Student.Gender + "<br>");
alert(
    "Họ và tên: " + Student.Name + "\n" +
    "Mã số sinh viên: " + Student.NumberID + "\n" +
    "Giới tính: " + Student.Gender
);
console.log("=== Thông tin sinh viên ===");
console.log("Họ và tên:", Student.Name);
console.log("Mã số sinh viên:", Student.NumberID);
console.log("Giới tính:", Student.Gender);

