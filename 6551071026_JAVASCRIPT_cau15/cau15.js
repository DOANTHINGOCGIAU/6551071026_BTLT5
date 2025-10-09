let User = {
    Name: "Max",
    Age: 20
};
document.write("<h3>Trước khi thay đổi:</h3>");
document.write("Name: " + User.Name + "<br>");
document.write("Age: " + User.Age + "<br><br>");

User.Surname = "Lee";
User.Age = 30;

document.write("<h3>Sau khi thay đổi:</h3>");
document.write("Name: " + User.Name + "<br>");
document.write("Surname: " + User.Surname + "<br>");
document.write("Age: " + User.Age + "<br><br>");
alert("User info:\nName: " + User.Name + "\nSurname: " + User.Surname + "\nAge: " + User.Age);
console.log("Thông tin User:");
console.log("Name:", User.Name);
console.log("Surname:", User.Surname);
console.log("Age:", User.Age);

