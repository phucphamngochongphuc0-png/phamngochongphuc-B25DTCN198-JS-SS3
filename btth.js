// khai báo các biến cần thiết 
let password = "";
let cnt = 0;
let loginSuccess = false;
do {
    password = prompt("Nhập mật khẩu:");
    if(password !== "admin1234"){
        
        cnt++;
        if(cnt == 3){
            alert("Tài khoản bị khóa do nhập sai quá 3 lần");
        }
    } else {
        alert("Đăng nhập thành công");
        
        loginSuccess = true;
    }
}while(password !== "admin1234" && cnt <= 3);

if(loginSuccess == true){

    let choice;
    let so_luong_sach;
    do{
         choice = +prompt("Nhập lựa chọn:");
         switch (choice) {
           
            case 1:
                so_luong_sach = Number(prompt("Nhập số lượng sách:"));
                for(let i = 1; i <= so_luong_sach; i++){
                    let price = +prompt("Nhập giá tiền của sách thứ " + i + ":");

                    if(price <= 0 || isNaN(price)){
                        console.log("Giá tiền không hợp lệ, vui lòng nhập lại");
                        continue;

                    }

                    console.log("tổng số tiền là ")
                    total_price += price;
                }
                break;
            case 2:
                console.log("Lựa chọn 2");
                for (let i = 1; i < 4; i++) {
                    for(let j = 1; j < 6; j++){
                        if(i === 2 && j ===  3){
                            console.log("Đang sửa chữa");
                            continue;
                        }
                        console.log("khu vực ", i, "sách thứ ", j);  
                        //hoặc khu vực ${i} sách thứ ${j}
                }
                break;
            case 3:
                console.log("Thoát chương trình");
                break;
        
            default:
                console.log("Lựa chọn không hợp lệ");
                break;
        }
    }while(choice != 3);
   
}
