const correctUserName = ("admin");
const correctPassWord = ("12345");

let attempt = 0;
let isLoggedIn = false;

while (attempt < 3 && !isLoggedIn) {
    let username = prompt("Nhập tên tài khoản: ");
    let passWord = prompt("Nhập mật khẩu: ");

    if (username !== correctUserName && passWord === correctPassWord) {
        console.log("Sai tên tài khoản!");
        alert("Sai tên tài khoản!");
        attempt++;
    } else if (username === correctUserName && passWord !== correctPassWord) {
        console.log("Sai mật khẩu!");
        alert("Sai mật khẩu!");
        attempt++;
    } else if (username !== correctUserName && passWord !== correctPassWord) {
        console.log("Sai tên tài khoản và mật khẩu!");
        alert("Sai tên tài khoản và mật khẩu!");
        attempt++;
    } else {
        console.log("Đăng nhập thành công!");
        alert("Đăng nhập thành công!");
        isLoggedIn = true;
        break;
    }
}

if (!isLoggedIn && attempt === 3) {
    console.log("Tài khoản đã bị khóa!!!");
    alert("Tài khoản đã bị khóa!!!");
}

let choice;

do {
    choice = Number(prompt(`
===== MENU QUẢN TRỊ THƯ VIỆN =====
1. Phân loại mã số sách
2. Thiết kế sơ đồ kho sách
3. Dự toán phí bảo trì sách
4. Tìm mã số sách may mắn
5. Thoát
================================
Nhập lựa chọn của bạn (1-5):
    `));

    switch (choice) {

       
        case 1: {
            let total = 0;
            let evenCount = 0;
            let oddCount = 0;

            while (true) {
                let code = Number(prompt("Nhập mã số sách (nhập 0 để dừng):"));
                if (code === 0) break;

                total++;
                code % 2 === 0 ? evenCount++ : oddCount++;
            }

            let result1 = `
Tổng số mã sách: ${total}
Số mã chẵn (Sách khoa học): ${evenCount}
Số mã lẻ (Sách nghệ thuật): ${oddCount}
            `;

            console.log(result1);
            alert(result1);
            break;
        }

      
        case 2: {
            let rows = Number(prompt("Nhập số hàng:"));
            let cols = Number(prompt("Nhập số cột:"));

            console.log("===== SƠ ĐỒ KHO SÁCH =====");
            alert("Sơ đồ kho sách đã được in ra Console!");

            for (let i = 1; i <= rows; i++) {
                for (let j = 1; j <= cols; j++) {
                    if (i === j) {
                        console.log(`[${i}-${j}] (Kệ ưu tiên)`);
                    } else {
                        console.log(`[${i}-${j}]`);
                    }
                }
            }
            break;
        }

    
        case 3: {
            let bookCount = Number(prompt("Nhập số lượng sách hiện có:"));
            let costPerBook = Number(prompt("Nhập phí bảo trì 1 cuốn (VNĐ):"));
            let years = Number(prompt("Nhập số năm dự toán:"));

            let message = "===== BẢNG PHÍ BẢO TRÌ =====\n";

            for (let year = 1; year <= years; year++) {
                let totalCost = bookCount * costPerBook;
                message += `Năm ${year}: ${totalCost.toFixed(0)} VNĐ\n`;
                costPerBook *= 1.1;
            }

            console.log(message);
            alert(message);
            break;
        }

       
        case 4: {
            let N = Number(prompt("Nhập N:"));
            let count = 0;
            let lucky = "";

            for (let i = 1; i <= N; i++) {
                if (i % 3 === 0 && i % 5 !== 0) {
                    lucky += i + " ";
                    count++;
                }
            }

            let result4 = `
Mã số sách may mắn:
${lucky}
Tổng số: ${count}
            `;

            console.log(result4);
            alert(result4);
            break;
        }

     
        case 5:
            console.log("Hệ thống đang đăng xuất...");
            alert("Hệ thống đang đăng xuất...");
            break;

        default:
            console.log("Lựa chọn không hợp lệ, vui lòng chọn lại!");
            alert("Lựa chọn không hợp lệ, vui lòng chọn lại!");
    }

} while (choice !== 5);
