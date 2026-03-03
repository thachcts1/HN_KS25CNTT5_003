let choice;


while (choice != 0) {
    choice = +(prompt(`
        Quản lí cầu thủ ngoại hạng anh
        --------------------------------
        1. xem toàn bộ đanh sách cầu thủ
        2. thêm cầu thủ mới
        3. xóa cầu thủ
        4. cập nhật thông tin cầu thủ
        5. tìm kiếm cầu thủ
        6. lọc cầu thủ theo vị trí + tổng giá trị chuyển nhượng vị trí
        7. sắp xếp danh sách cầu thủ
        8. thống kê đội bóng
        0. thoát chương trình
        ----------------------------------
        Nhập lựa chọn của bạn (0-8):
        `));
    switch (choice) {
        case 1:
            let squad = alert(`
                 Id: 1, Tên: Cristiano Ronaldo, Vị trí: Tiền đạo, Tuổi: 40, Giá trị chuyển nhượng: 2 tỷ, Chân phải 5/5
                 Id: 2, Tên: Leoneo Messi, Vị trí: Tiền đạo cánh, Tuổi: 37, Giá trị chuyển nhượng: 2 tỷ, Chân trái 5/5
                 Id: 3, Tên: Lamil Yamal, Vị trí: Tiền đạo, Tuổi: 19, Giá trị chuyển nhượng: 900 triệu, Chân trái 4/5
                 Id: 4, Tên: Lewandoski, Vị trí: Tiền đạo, Tuổi: 36, Giá trị chuyển nhượng: 1 tỷ, Chân phải 4/5
                 Id: 5, Tên: David Beckham, Vị trí: Tiền Vệ, Tuổi: 40, Giá trị chuyển nhượng: 4 tỷ, Chân phải 5/5
`);
        case 2:

        case 3:
            let Id = Date.now();
            let name = prompt(` Nhập tên cầu thủ `);
            let location = prompt(` hãy nhập vị trí của cầu thủ đó`);
            let age = prompt(` nhập tổi của cầu thủ đó`);
            let transferValue = prompt(` Nhập giá trị chuyển nhượng`);
            let foot = prompt(` nhập chân vd (4/5)`);


        case 4:
        case 5:
        case 6:
        case 7:
        case 8:
        case 0:
    }
}