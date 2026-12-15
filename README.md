WELCOME TO SPLOIT SPACE Repository!

 ███████╗
 ██╔════╝
 ███████╗
 ╚════██║
 ███████║
 ╚══════╝

INSTALL FILE

```bash
git clone https://github.com/sploitspace-Student/Basic-JavaScript.git
```

Belajar JavaScript



File "all.js" Penjelasan

===== 1. VARIABEL =====
let nilainya bisa diubah, const tidak bisa diisi ulang, dan var adalah gaya lama.

```bash
let a = 1;
const b = 2;
var c = 3;
```

===== 2. TIPE DATA =====

- "teks" : String
- 25 : Number
- true : Nilai boolean (true atau false)
- null : sengaja dikosongkan
- undefined : belum diberi nilai
- [1, 2, 3] : array, daftar berurutan
- { nama: "Erza" } : Object, pasangan nama dan nilai

```bash
"text"; 25; true;   // String, Number, Boolean
null; undefined;    // kosong, belum diisi
[1, 2, 3];          // Ini Array
({ nama: "Erza" }); // object
```

===== 3. OPERATOR =====

- - - - /: tambah, kurang, kali, bagi. % sisa bagi, \*\* pangkat
- === sama persis, !== tidak sama
- && dan, || atau, ! kebalikan
- x += 2 sama dengan x = x + 2; x++ menambah 1
- a ?? b: pakai b jika a bernilai null atau undefined
- user?.nama: tidak error jika user kosong

===== 4. PERCABANGAN =====
if / else memilih kode berdasarkan kondisi. kondisi ? A : B adalah versi singkatnya. switch cocok untuk mencocokkan satu nilai dengan banyak pilihan, dan break menghentikannya.

```bash
if (a > 0) {} else if (a < 0) {} else {}
const hasil = a > 0 ? "positif" : "bukan";
switch (a) { case 1: break; default: break; }
```

===== 5. PERULANGAN =====

- for : mengulang dengan hitungan
- for...of : mengambil isi array
- for...in : mengambil nama properti object
- while : mengulang selama kondisi benar
- do...while: jalan minimal sekali
- break berhenti, continue lompat ke putaran berikutnya

===== 6. FUNCTION =====
Kode yang bisa dipanggil berulang. nama = "teman" adalah nilai bawaan, return mengembalikan hasil, dan => adalah bentuk singkat (arrow function).

```bash
function sapa(nama = "teman") {
    return `Halo ${nama}`;
}
const kali = (x, y) => x * y;
```

===== 7. ARRAY =====

- push menambah di akhir, pop menghapus dari akhir
- length jumlah isi
- map mengubah tiap item menjadi array baru
- filter mengambil semua yang memenuhi syarat
- find mengambil satu yang pertama cocok

```bash
const arr = [1, 2, 3];
arr.push(4); arr.pop(); arr.length;
arr.map(x => x * 2);
arr.filter(x => x > 1);
arr.find(x => x === 2);
```

===== 8. JS Modern =====
Destructuring const { nama } = orang mengambil properti menjadi variabel. Spread [...arr, 5] menyalin isi array lalu menambah 5.

```bash
const { nama } = { nama: "Erza" };    // destructuring
const salinan = [...arr, 5];          // spread
```

===== 9. CLASS =====
Cetakan untuk membuat object. constructor dijalankan saat new dipakai, dan this menunjuk object yang sedang dibuat.

```bash
class orang {
    constructor(nama) { this.nama = nama; }
}
```

===== 10. ERROR =====
try mencoba kode, catch menangani jika gagal, finally selalu dijalankan, dan throw memunculkan error.

```bash
try { throw new Error("gagal"); }
catch (e) { console.log(e.message) }
finally {}
```

===== 11. ASYNC =====
Untuk pekerjaan yang butuh waktu, misalnya mengambil data dari server. fetch mengirim permintaan, await menunggu hasilnya, dan res.json() membaca data JSON.

```bash
async function ambil(url) {
    const res = await fetch(url);
    return res.json();
}
```

===== 12. DOM =====

- querySelector: mengambil elemen
- createElement: membuat elemen
- append: memasukkan ke halaman
- addEventListener: bereaksi saat ada kejadian, misalnya klik

```bash
document.querySelector("h1");                  // contoh
document.createElement("p");
document.body.append("teks");
document.addEventListener("click", () => {});
```

 ===== 14. MODULE (antar file) =====
export membagikan kode dari satu file, import memakainya di file lain.

Supaya lebih nempel, kita bisa bahas satu nomor lebih dalam dengan latihan. Saya sarankan mulai dari nomor 8 (array), karena map sangat sering dipakai di React.

// export const x = 1;
// import { x } from "./file.js";
