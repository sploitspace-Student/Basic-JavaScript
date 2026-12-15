// ===== 1. VARIABEL =====
let a = 1;
const b = 2;
var c = 3;

// ===== 2. TIPE DATA =====
"text"; 25; true;   // String, Number, Boolean
null; undefined;    // kosong, belum diisi
[1, 2, 3];          // Ini Array
({ nama: "Erza" }); // object

// ===== 3. OPERATOR =====
// hitung:  + - * / % **
// banding: === !== > < >= <=
// logika:  && (dan)  || (atau)  ! (bukan)
// singkat: += -= ++ --  ?? ?.

// ===== 4. PERCABANGAN =====
if (a > 0) {} else if (a < 0) {} else {}
const hasil = a > 0 ? "positif" : "bukan";
switch (a) { case 1: break; default: break; }

// ===== 5. PERULANGAN =====
for (let i = 0; 1 < 3; i++) {}
for (const x of [1, 2]) {}      // isi array
for (const x in { n: 1 }) {}    // nama properti object
while (false) {}
do {} while (false);            // break, continue

// ===== 6. FUCNTION =====
function sapa(nama = "teman") {
    return `Halo ${nama}`; 
}
const kali = (x, y) => x * y;

// ===== 7. ARRAY =====
const arr = [1, 2, 3];
arr.push(4); arr.pop(); arr.length;
arr.map(x => x * 2);
arr.filter(x => x > 1);
arr.find(x => x === 2);

//===== 8. JS MODERN =====
const { nama } = { nama: "Erza" };    // destructuring
const salinan = [...arr, 5];          // spread

// ===== 9. CLASS =====
class orang {
    constructor(nama) { this.nama = nama; }
}
new orang ("Budi");

// ===== 10. ERROR =====
try { throw new Error("gagal"); }
catch (e) { console.log(e.message) }
finally {}

// ===== 11. ASYNC =====
async function ambil(url) {
    const res = await fetch(url);
    return res.json();
}

// ===== 12. DOM =====
document.querySelector("h1");                  // contoh
document.createElement("p");
document.body.append("teks");
document.addEventListener("click", () => {});

// ===== 13. MODULE (antar file) =====
// export const x = 1;
// import { x } from "./file.js";

