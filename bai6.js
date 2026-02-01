let tongPhanHoi = 0;
let khieuNaiNghiemTrong = 0;
let khieuNaiTrungBinh = 0;
let khieuNaiNhe = 0;
let deXuatCaiThien = 0;
let phanHoiTichCuc = 0;

while (true) {
    let luaChon = prompt("Có khiếu nại/phản hồi mới không? (có/không)");

    if (luaChon === "không") {
        break;
    }

    if (luaChon !== "có") {
        alert("Vui lòng nhập 'có' hoặc 'không'");
        continue;
    }

    let tenBanDoc;
    do {
        tenBanDoc = prompt("Tên bạn đọc (không để trống):");
    } while (!tenBanDoc);

    let maThe;
    do {
        maThe = prompt("Mã thẻ bạn đọc (không để trống):");
    } while (!maThe);

    let loai;
    do {
        loai = parseInt(
            prompt(
                "Loại phản hồi:\n" +
                "1. Phàn nàn / Khiếu nại\n" +
                "2. Đề xuất cải thiện\n" +
                "3. Phản hồi tích cực\n" +
                "4. Khác"
            )
        );
    } while (![1, 2, 3, 4].includes(loai));

    let mucDo = 0;

    if (loai === 1) {
        do {
            mucDo = parseInt(
                prompt(
                    "Mức độ nghiêm trọng:\n" +
                    "1. Nhẹ\n" +
                    "2. Trung bình\n" +
                    "3. Nghiêm trọng"
                )
            );
        } while (![1, 2, 3].includes(mucDo));
    }

    let noiDung = prompt("Nội dung phản hồi:");

    if (loai === 1 && mucDo === 3) {
        alert("Chuyển ngay lãnh đạo xử lý (khiếu nại nghiêm trọng)");
        khieuNaiNghiemTrong++;
    } 
    else if (loai === 1 && mucDo === 2) {
        alert("Ghi nhận xử lý trong ngày (khiếu nại trung bình)");
        khieuNaiTrungBinh++;
    } 
    else if (loai === 1 && mucDo === 1) {
        alert("Xử lý ngay tại quầy (khiếu nại nhẹ)");
        khieuNaiNhe++;
    } 
    else if (loai === 2) {
        alert("Ghi nhận đề xuất cải thiện");
        deXuatCaiThien++;
    } 
    else {
        alert("Ghi nhận phản hồi tích cực");
        phanHoiTichCuc++;
    }

    tongPhanHoi++;
}

alert(
    "BÁO CÁO CUỐI CA\n" +
    "Tổng số phản hồi: " + tongPhanHoi + "\n" +
    "Khiếu nại nghiêm trọng: " + khieuNaiNghiemTrong + "\n" +
    "Khiếu nại trung bình: " + khieuNaiTrungBinh + "\n" +
    "Khiếu nại nhẹ: " + khieuNaiNhe + "\n" +
    "Đề xuất cải thiện: " + deXuatCaiThien + "\n" +
    "Phản hồi tích cực: " + phanHoiTichCuc
);
