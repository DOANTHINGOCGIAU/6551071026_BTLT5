function tinhGiaTri(b,n){
    let kq=1;
    for(let i=0;i<n;i++){
        kq*=b;
    }
    return kq;
}
    var b=parseInt(prompt("Nhập b:"));
    var n=parseInt(prompt("nhập n:"));
    if(b<=0||n<0||isNaN(b)||isNaN(n)){
      document.write("Vui lòng nhập 2 số nguyên dương");   
    }else{
       var kq=tinhGiaTri(b,n);
       document.write("Kết quả của " + b + "<sup>" + n + "</sup>" +" là " + kq); 
    }