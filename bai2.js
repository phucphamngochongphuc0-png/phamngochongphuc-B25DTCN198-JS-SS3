
let soLuotTra = parseInt(prompt("Hôm nay có bao nhiêu lượt trả sách?"));
let tongLuotTra = 0;

for (let i = 1; i <= soLuotTra; i++) {

    alert("Nhập thông tin lượt trả thứ " + i);

    let tenNguoiTra = prompt("Tên người trả:");
    let tenSach = prompt("Tên sách:");

    let soNgayMuon;

    do {
        soNgayMuon = parseInt(
            prompt("Số ngày đã mượn thực tế (số nguyên ≥ 1):")
        );
    } while (isNaN(soNgayMuon) || soNgayMuon < 1);

    if (soNgayMuon <= 14) {
        alert("Trả đúng hạn");
    } else if (soNgayMuon <= 21) {
        alert("Trả muộn nhẹ - Phạt nhắc nhở");
    } else {
        alert("Quá hạn nghiêm trọng - Cần ghi biên bản phạt");
    }

    tongLuotTra++;
}
alert("Tổng số lượt trả sách trong ngày: " + tongLuotTra);
