let soLanThanhCong = 0;
let soLanThatBai = 0;

while (true) {
    let luaChon = prompt("Có yêu cầu gia hạn không? (có/không)");

    if (luaChon === "không") {
        break;
    }

    if (luaChon !== "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let tenBanDoc = prompt("Tên bạn đọc:");
    let tenSach = prompt("Tên sách:");

    let soNgayDaMuon;
    let soNgayGiaHan;

    do {
        soNgayDaMuon = parseInt(prompt("Số ngày đã mượn (≥ 1):"));
    } while (isNaN(soNgayDaMuon) || soNgayDaMuon < 1);

    do {
        soNgayGiaHan = parseInt(prompt("Số ngày muốn gia hạn (≥ 1):"));
    } while (isNaN(soNgayGiaHan) || soNgayGiaHan < 1);

    let tongSoNgay = soNgayDaMuon + soNgayGiaHan;

    if (tongSoNgay > 60) {
        alert("Không được gia hạn: Tổng thời gian vượt quá 60 ngày tối đa");
        soLanThatBai++;
    } else if (soNgayDaMuon > 45) {
        alert("Không được gia hạn: Đã mượn quá lâu (>45 ngày)");
        soLanThatBai++;
    } else {
        alert("Gia hạn thành công");
        soLanThanhCong++;
    }
}

alert(
    "Thống kê ca làm việc:\n" +
    "Số lần gia hạn thành công: " + soLanThanhCong + "\n" +
    "Số lần gia hạn không thành công: " + soLanThatBai
);
