//them lien he moi
let listInfor =()=>{
    let newName = document.getElementById("contact-name").value;
    let newPhone = document.getElementById("contact-phone").value;
    let newEmail = document.getElementById("contact-email").value;
     
    if(newName ==="" || newName.lenght <2 || newName=== Number ){
        console.log("hello")
        alert("Họ tên không được để trống! hoặc Họ tên phải có ít nhất 2 ký tự! hoặc Họ tên không được chứa số hoặc ký tự đặc biệt!");
    }
    if(newPhone ===":" || newPhone.startsWith("0") || newPhone.lenght <9 ){
        console.log("hi");
        
        alert("Số điện thoại không được để trống hoặc Số điện thoại không hợp lệ! Vui lòng nhập số điện thoại 10 chữ số (bắt đầu bằng 0) hoặc định dạng quốc tế (+84...)");
    }
    if(newEmail=== null || newEmail ==="!@"){
        console.log("abc");
        
        alert("Email không được để trống!hoặc Email không hợp lệ! hoặc Email đã tồn tại trong danh bạ!");
    }
}