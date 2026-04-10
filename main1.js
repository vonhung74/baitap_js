let n = Number (prompt ("Nhập số n:"));

// KIỂM TRA CHẴN LẺ 

function kiemtrachanle (n) {
    if (n % 2 === 0) {
        return "Chẵn";
    } else {
        return "Lẻ";
    }
}
console.log("Cách 1:", kiemtrachanle(n));

const kiemtrachanle2 = function (n) {
    return (n % 2 === 0) ? "Chẵn" : "Lẻ";
};

console.log("Cách 2:", kiemtrachanle2(n));

const kiemtrachanle3 = (n) => (n % 2 === 0) ? "Chẵn" : "Lẻ";
console.log("Cách 3:", kiemtrachanle3(n));

//KIỂM TRA SỐ NGUYÊN TỐ

function laSonguyento(n) {

    if (n < 2) {
        return false;
    }
// n có 1 ước thì ước phải <= căn bậc 2 n
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}

const laSonguyento2 = function (n) {
    if (n < 2) return false ;

    for (let i = 2; i <=Math.sqrt (n); i++) {
        if ( n% i=== 0) return false;
    }
    return true;
} ;

const laSonguyento3 = (n) => {
    if (n < 2) return false;

    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
};

console.log("=== KIỂM TRA SỐ NGUYÊN TỐ ===");
console.log("Cách 1:", laSonguyento(n));
console.log("Cách 2:", laSonguyento2(n));
console.log("Cách 3:", laSonguyento3(n));

//VÒNG LẶP
//Phần 1: In các số nguyên tố từ 1 → n

console.log("===CÁC SỐ NGUYÊN TỐ TỪ 1 ĐẾN n===");
for (let i = 1; i <= n; i++) {
    if (laSonguyento(i)) {
        console.log(i);
    }
}

//Phần 2: Tính tổng các số chia hết cho 3 hoặc 5
let tong = 0;
for (let i = 1; i <= n; i++) {
    let chiahetcho3 = (i % 3 === 0);
    let chiahetcho5 = (i % 5 === 0);

    if (chiahetcho3 === true  || chiahetcho5 === true){
        tong = tong + i;
        console.log("cộng thêm:", i, "=>Tổng hiện tại:", tong);

    }
}
console.log("Tổng các số chia hết cho 3 hoặc 5 từ 1 đến n là:", tong);
