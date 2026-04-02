// Soal 1
function hitungTotalBelanja(totalBelanja, isMember){

    let diskon = 0;
    if (totalBelanja >= 500000) {
        diskon = 0.2; //diskon 20%
    } else if (totalBelanja >= 300000) {
        diskon = 0.1; //diskon 10%
    } 
        
    if (isMember) {
        diskon += 0.05; //diskon 5%
    }
    let totalBayar = totalBelanja - (totalBelanja * diskon);
    console.log(`Total yang harus dibayar: ${totalBayar}`);
}
hitungTotalBelanja(570000, true);

hitungTotalBelanja(70000, true);
hitungTotalBelanja(470000, false);
hitungTotalBelanja(470000, true);

// soal 2
const login = (username, password) => {
    if (username !== "admin") {
        console.log("Username salah")
    } else if (password !== "12345") {
        console.log("Password salah")
    } else 
        console.log("Login Berhasil")
}
login("admin", "12345")
login("lain", "12345")

// Soal 3
const tahunKabisat = (tahun) => {
    if (tahun % 400 === 0 || tahun % 4 === 0) {
        console.log("Ini tahun kabisat")
    } else {
        console.log("Ini bukan tahun kabisat")
    }
}

tahunKabisat(2008)