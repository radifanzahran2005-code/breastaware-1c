"use strict";
// Soal, opsi, indeks jawaban, pembahasan, nomor modul.
const questions=[
 ["Ke mana ASI mengalir setelah diproduksi di lobulus?",["Melalui kelenjar getah bening","Melalui duktus menuju puting","Langsung ke areola melalui jaringan lemak"],1,"Lobulus memproduksi ASI. Saluran kecil bernama duktus membawanya ke puting.",1],
 ["Selama bertahun-tahun, kedua sisi payudara Nia terasa lebih penuh menjelang haid. Apa yang paling penting ia sampaikan jika kini merasakan penebalan baru?",["Letak penebalan dan kapan mulai terasa","Hanya tanggal terakhir menstruasi","Ukuran payudara dibandingkan dengan teman sebaya"],0,"Mengenali pola yang berulang membantu menjelaskan apa yang baru. Penebalan baru perlu diperiksa.",1],
 ["Apa arti panggilan untuk pemeriksaan lanjutan setelah mamografi skrining?",["Dokter sudah memastikan kanker","Pasien pasti memerlukan operasi","Tim medis membutuhkan informasi lebih jelas"],2,"Pemeriksaan lanjutan dapat memperjelas bagian gambar yang masih meragukan. Pastikan jadwal dan cara menerima hasil.",2],
 ["Bila dokter perlu memastikan apakah suatu jaringan mengandung sel kanker, pemeriksaan apa yang dapat memberikan kepastian?",["Pengamatan di cermin","Biopsi dan pemeriksaan sampel di laboratorium","Penilaian bentuk dengan perabaan saja"],1,"Melalui biopsi, tenaga medis mengambil sampel untuk diperiksa oleh ahli patologi.",2],
 ["Ibu dan saudara perempuan Ayu tidak pernah terkena kanker payudara. Apa kesimpulan yang tepat?",["Risiko Ayu pasti nol","Ayu tidak perlu memperhatikan perubahan","Ayu tetap dapat mengalami kanker payudara"],2,"Banyak kasus terjadi tanpa riwayat keluarga yang diketahui. Riwayat dari pihak ayah juga relevan.",3],
 ["Kebiasaan mana yang dapat membantu menurunkan risiko kanker payudara?",["Bergerak aktif secara teratur sesuai kemampuan","Melakukan SADARI setiap hari","Meminum suplemen sebagai pengganti pemeriksaan"],0,"Aktivitas fisik dapat membantu mengurangi risiko. Kebiasaan ini tidak memberikan jaminan bebas kanker.",3],
 ["Ada benjolan baru di dekat ketiak yang tidak terasa nyeri. Apa langkah yang tepat?",["Menunggu sampai muncul rasa nyeri","Segera menghubungi tenaga kesehatan","Membandingkannya dengan bentuk pada simulasi"],1,"Benjolan baru tetap perlu diperiksa. Rasa nyeri dan bentuk saja tidak dapat menentukan penyebabnya.",4],
 ["Hasil mamografi bulan lalu normal, tetapi kini ada cekungan baru pada kulit payudara. Apa yang sebaiknya dilakukan?",["Berkonsultasi sekarang dan membawa hasil sebelumnya bila ada","Menunggu skrining rutin berikutnya","Menunggu sampai ada benjolan juga"],0,"Hasil lama tidak menjelaskan perubahan baru. Satu tanda baru sudah cukup untuk menghubungi dokter.",4],
 ["Selain benjolan, perubahan mana yang perlu segera disampaikan kepada dokter?",["Perbedaan ukuran ringan yang sama sejak remaja","Rasa penuh yang biasa terjadi menjelang haid dan mereda","Cairan berdarah yang baru keluar sendiri dari puting"],2,"Cairan yang tidak biasa di luar ASI, terutama bila berdarah, perlu dievaluasi tenaga kesehatan.",4],
 ["Apa tujuan utama SADARI?",["Menggantikan seluruh skrining","Mengenali perubahan dari kondisi biasanya","Menentukan stadium penyakit"],1,"SADARI adalah pemeriksaan payudara sendiri untuk mengenali perubahan. Pemeriksaan medis dan skrining tetap mengikuti anjuran tenaga kesehatan.",5],
 ["Haid dimulai 3 Mei dan selesai 7 Mei. Menurut panduan Kemenkes, kapan rentang SADARI?",["10–13 Mei","14–17 Mei","9–12 Mei"],2,"Tanggal 3 Mei dihitung sebagai hari ke-1. Tambahkan 6 dan 9 hari untuk memperoleh hari ke-7 dan ke-10.",5],
 ["Bagaimana memilih jadwal SADARI setelah menopause?",["Pilih satu tanggal tetap setiap bulan","Hanya saat ada nyeri","Tunggu perkiraan haid berikutnya"],0,"Tanggal yang sama setiap bulan memudahkan mengingat jadwal. Keluhan baru perlu segera dikonsultasikan.",5],
 ["Bagaimana mengurangi kemungkinan ada area yang terlewat saat meraba?",["Hanya memeriksa bagian tengah","Menggunakan bantalan tiga jari tengah dengan jalur teratur hingga dekat ketiak","Menekan bagian yang sensitif sekuat mungkin"],1,"Ikuti pola yang konsisten pada kedua sisi dengan tekanan yang nyaman, termasuk area dekat ketiak.",5],
 ["Kalimat pembuka mana yang paling membantu dokter memahami keluhan?",["Saya sudah membandingkan dengan banyak foto.","Saya khawatir karena mendengar cerita teman.","Sejak dua hari lalu ada benjolan baru di sisi kiri dekat ketiak."],2,"Sebutkan jenis perubahan, waktu mulai, dan lokasi. Informasi ini membantu dokter menentukan pertanyaan berikutnya.",6],
 ["Setelah diberi rujukan USG, apa yang penting dikonfirmasi?",["Tujuan, persiapan, dan kapan hasil akan dijelaskan","Apakah skor kuis bisa menggantikan USG","Apakah hasil selalu normal jika keluhan tidak nyeri"],0,"Pastikan kamu mengetahui langkah selanjutnya, siapa yang menjelaskan hasil, dan kapan perlu kembali.",6],
 ["Apa nama area berpigmen yang mengelilingi puting?", ["Areola", "Lobulus", "Duktus"], 0, "Areola mengelilingi puting. Lobulus merupakan bagian kelenjar, sedangkan duktus menyalurkan ASI.", 1],
 ["Kedua payudara terasa penuh menjelang haid dan kembali seperti biasa sesudahnya. Informasi apa yang paling membantu mengenali pola ini?", ["Kapan sensasi muncul dan mereda dalam beberapa siklus", "Apakah ukuran kedua sisi identik", "Apakah teman sebaya mengalami hal serupa"], 0, "Membandingkan pola tubuh sendiri membantu mengenali perubahan dari waktu ke waktu.", 1],
 ["Apa arti istilah “invasif” pada laporan kanker payudara?", ["Sel telah menembus batas jaringan asal", "Sel pasti sudah mencapai organ jauh", "Sel masih terbatas di dalam saluran"], 0, "Pertumbuhan ke sekitar tempat asal berbeda dari metastasis jauh. Luas penyakit ditentukan dengan informasi tambahan.", 2],
 ["Mira menjalani mamografi karena ada keluhan baru. Apa tujuan pemeriksaan diagnostik ini?", ["Menilai lebih dekat area yang dikeluhkan", "Menghitung kemungkinan mewariskan gen tertentu", "Menetapkan jenis sel melalui gambar saja"], 0, "Mamografi diagnostik membantu menilai area tertentu. Penilaian sel memerlukan pemeriksaan sampel.", 2],
 ["Dalam contoh rekaan, angka kejadian naik dari 2 menjadi 3 per 100 orang. Berapa selisih absolutnya?", ["1 poin persentase", "50 poin persentase", "3 poin persentase"], 0, "Kurangi 3% dengan 2%. Angka 50% adalah kenaikan relatif terhadap 2%, bukan selisih absolut.", 3],
 ["Tante dari pihak ayah pernah didiagnosis kanker payudara. Informasi mana yang berguna bagi dokter?", ["Hubungan keluarga dan perkiraan usia saat diagnosis", "Hanya riwayat dari pihak ibu", "Hanya riwayat kerabat yang serumah"], 0, "Riwayat dari kedua sisi keluarga relevan. Usia saat diagnosis memberi konteks tambahan.", 3],
 ["Puting Rena yang biasanya menonjol sekarang tertarik ke dalam. Ia tidak merasakan benjolan. Bagaimana menanggapinya?", ["Sampaikan perubahan baru ini kepada tenaga kesehatan", "Amati hanya bila muncul cairan", "Tunggu sampai perubahan terjadi di kedua sisi"], 0, "Perubahan arah puting yang baru perlu diperiksa meski tanpa benjolan.", 4],
 ["Kulit di satu sisi tampak menebal seperti kulit jeruk. Keterangan mana yang paling berguna saat menelepon klinik?", ["Sisi yang berubah, tampilan kulit, dan kapan mulai terlihat", "Perkiraan stadium berdasarkan foto", "Hanya ukuran pakaian yang digunakan"], 0, "Sebutkan apa yang terlihat dan kapan mulai terjadi. Penampilan kulit saja tidak menentukan penyebab.", 4],
 ["Mengapa kondisi benjolan sulit dipastikan hanya dari teksturnya?", ["Penyebab berbeda dapat menghasilkan temuan yang serupa", "Benjolan yang kenyal selalu jinak", "Benjolan yang keras selalu ganas"], 0, "Perabaan membantu menemukan perubahan. Penilaian klinis dan tes lanjutan bila perlu membantu mengetahui penyebabnya.", 4],
 ["Ketika memeriksa sisi kanan sambil berbaring, bagaimana posisi yang sesuai?", ["Bantal di bawah bahu kanan, tangan kiri meraba", "Bantal di bawah bahu kiri, tangan kanan meraba sisi kanan", "Kedua tangan di belakang kepala sepanjang waktu"], 0, "Tangan di sisi yang diperiksa bisa diletakkan di belakang kepala bila nyaman. Tangan lainnya meraba.", 5],
 ["Hari pertama haid jatuh pada 27 April. Tanggal berapa yang termasuk hari ke-7 sampai ke-10?", ["3–6 Mei", "4–7 Mei", "2–5 Mei"], 0, "Tanggal 30 April adalah hari ke-4 dan 1 Mei hari ke-5. Maka 3 Mei hari ke-7.", 5],
 ["Mengapa pengingat berbasis siklus meminta tanggal awal haid yang baru?", ["Panjang siklus dapat berubah setiap bulan", "Hari pertama selalu jatuh pada tanggal yang sama", "Perhitungan harus dimulai pada hari terakhir haid"], 0, "Untuk menghitung hari ke-7 hingga ke-10, pakai hari pertama haid yang benar-benar terjadi.", 5],
 ["Bagaimana menyesuaikan tekanan ketika melakukan perabaan?", ["Mulai ringan dan tambah bertahap sejauh nyaman", "Gunakan tekanan paling kuat sejak awal", "Tekan terus sampai bagian yang diperiksa terasa nyeri"], 0, "Tekanan bertahap membantu mengenali jaringan pada kedalaman berbeda. Hindari tekanan yang menyebabkan nyeri.", 5],
 ["Rika lupa tanggal pasti keluhan mulai muncul. Apa yang dapat ia lakukan?", ["Sebutkan perkiraan waktu dan jelaskan bahwa tanggalnya belum pasti", "Tunda konsultasi sampai ingat hari yang tepat", "Pilih satu tanggal pasti meski tidak yakin"], 0, "Informasi seperti “sekitar minggu lalu” tetap berguna. Ketidakpastian boleh disampaikan.", 6],
 ["Hasil pemeriksaan belum diterima sesuai waktu yang dijanjikan. Apa langkah berikutnya?", ["Hubungi fasilitas pemeriksa untuk menanyakan hasil dan tindak lanjut", "Anggap hasilnya normal karena belum dihubungi", "Menebak hasil dari lama waktu tunggu"], 0, "Lama menunggu tidak menunjukkan isi laporan. Konfirmasi kapan dan dengan siapa hasil akan dibahas.", 6],
 ["Apa fungsi lobulus saat menyusui?", ["Memproduksi ASI", "Mengalirkan cairan getah bening", "Memberi warna pada areola"], 0, "ASI dihasilkan oleh sel di lobulus sebelum dialirkan melalui duktus.", 1],
 ["Mengapa daerah dekat ketiak ikut diperhatikan saat mengenali perubahan payudara?", ["Jaringan payudara menjangkau sisi luar dan ada kelenjar getah bening di area itu", "Semua saluran ASI berakhir di ketiak", "Ukuran ketiak menentukan kepadatan payudara"], 0, "Perubahan di dekat ketiak bisa relevan. Sampaikan benjolan atau pembengkakan baru di sana.", 1],
 ["USG menunjukkan massa padat. Apa yang dapat disimpulkan dari kata “padat” saja?", ["Temuan masih perlu ditafsirkan bersama informasi lain", "Massa pasti bersifat ganas", "Massa pasti berupa kista sederhana berisi cairan"], 0, "Massa padat juga bisa jinak, seperti fibroadenoma. Ikuti rekomendasi pemeriksaan dokter.", 2],
 ["Pada DCIS, di mana sel abnormal ditemukan?", ["Masih di dalam saluran payudara", "Sudah menyebar ke organ jauh", "Hanya di kelenjar getah bening ketiak"], 0, "Istilah in situ menunjukkan sel abnormal masih terbatas di tempat asalnya. Penanganan tetap dibahas dengan dokter.", 2],
 ["Apa arti ditemukannya varian BRCA tertentu yang meningkatkan risiko?", ["Peluang penyakit dapat meningkat dan perlu dibahas secara individual", "Orang itu otomatis terdiagnosis kanker", "Semua anggota keluarga memiliki varian yang sama"], 0, "Risiko genetik berbeda dari diagnosis. Konseling membantu memahami implikasi bagi individu dan keluarga.", 3],
 ["Setelah melihat unggahan tentang terapi hormon, apa langkah yang tepat bagi orang yang sedang menjalaninya?", ["Tanyakan manfaat dan risiko terapi kepada dokter yang merawat", "Hentikan sendiri semua obat mulai hari ini", "Samakan dosis dengan pengalaman orang lain"], 0, "Pertimbangan terapi dipengaruhi riwayat kesehatan dan tujuan pengobatan masing-masing.", 3],
 ["Suatu area baru terasa lebih tebal tetapi tidak membentuk benjolan bulat. Perlukah disampaikan?", ["Ya, jelaskan lokasinya dan sejak kapan terasa", "Hanya jika batasnya dapat diukur dengan tepat", "Hanya jika muncul juga di sisi lain"], 0, "Perubahan dapat berupa penebalan tanpa bulatan yang jelas. Kamu tidak harus mengukur bagian tersebut sebelum mencari pemeriksaan.", 4],
 ["Cairan puting yang tidak biasa tampak pada pakaian. Informasi apa yang baik untuk dicatat?", ["Sisi, warna, dan apakah keluar dengan sendirinya", "Banyaknya cairan setelah puting berulang kali dipencet", "Jumlah hari sampai jadwal skrining berikutnya"], 0, "Catat hal yang sudah terlihat. Tidak perlu memencet berulang untuk mengumpulkan contoh. Hubungi tenaga kesehatan.", 4],
 ["Keluhan mana yang sebaiknya disampaikan walau tidak ada benjolan yang teraba?", ["Nyeri yang menetap di satu lokasi", "Warna areola yang sudah sama sejak lama tanpa perubahan", "Perbedaan ukuran ringan yang stabil sejak remaja"], 0, "Nyeri menetap dapat memiliki banyak penyebab dan perlu dievaluasi. Beri tahu dokter di mana dan sejak kapan terasa.", 4],
 ["Mengapa posisi lengan diubah ketika mengamati payudara di cermin?", ["Sebagian perubahan kulit lebih mudah terlihat pada posisi tertentu", "Untuk mengukur kedalaman benjolan dari pantulan", "Untuk memastikan kedua sisi berukuran sama"], 0, "Perubahan posisi membantu mengamati tarikan atau cekungan. Ukuran kedua sisi tidak harus persis sama.", 5],
 ["Berapa kali pemeriksaan rutin perlu dijadwalkan dalam rentang hari ke-7 sampai ke-10 menurut panduan modul?", ["Pilih satu hari yang nyaman dalam rentang itu", "Setiap hari selama empat hari", "Dua kali sehari sampai hari ke-10"], 0, "Rentang tersebut memberi pilihan waktu untuk kebiasaan bulanan. Bila ada keluhan baru, segera konsultasikan.", 5],
 ["Bila haid mulai 26 Februari pada tahun dengan 28 hari di bulan Februari, kapan hari ke-7?", ["4 Maret", "5 Maret", "7 Maret"], 0, "Tanggal 26 dihitung sebagai hari pertama. Tanggal 1 Maret adalah hari ke-4 sehingga 4 Maret adalah hari ke-7.", 5],
 ["Apa yang sebenarnya diukur oleh nilai simulasi model BA-02?", ["Kecocokan lokasi dan ciri jawaban dengan skenario", "Risiko kanker individu", "Kemampuan meraba jaringan asli melalui layar"], 0, "Model fiktif melatih pengamatan dan cara mendeskripsikan temuan. Layar tidak dapat memeriksa tubuh.", 5],
 ["Apa yang disebut SADANIS?", ["Pemeriksaan payudara klinis oleh tenaga kesehatan", "Pemeriksaan mandiri di depan cermin", "Tes genetik untuk semua anggota keluarga"], 0, "Dalam SADANIS, tenaga kesehatan memeriksa payudara secara klinis dan mempertimbangkan tindak lanjut sesuai temuan.", 6],
 ["Bagaimana memastikan rencana tindak lanjut sudah dipahami sebelum pulang?", ["Ulangi langkah dan tanggal dengan kata sendiri lalu minta konfirmasi", "Ingat satu istilah dari laporan saja", "Tunggu hingga jadwal lewat sebelum bertanya"], 0, "Mengulangi rencana memberi kesempatan bagi tenaga kesehatan untuk meluruskan informasi yang belum jelas.", 6]
];
// Jumlah per topik tetap sama agar sesi mudah dibandingkan.
const quota=[2,2,2,3,4,2],total=15;
let phase,index,points,round,wrong,options,answered;
const validId=n=>Number.isInteger(n)&&n>=0&&n<questions.length;
function shuffled(values){
  const a=values.slice();
  for(let i=a.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function drawQuiz(user){
  const cycle=user.cycle||(user.cycle={used:[],last:[]});
  if(cycle.used.length>=questions.length)cycle.used=[];
  const selected=[];
  quota.forEach((count,m)=>{
    const ids=questions.map((_,id)=>id).filter(id=>questions[id][4]===m+1&&!cycle.used.includes(id)&&!cycle.last.includes(id));
    selected.push(...shuffled(ids).slice(0,count));
  });
  if(selected.length!==total){
    delete user.cycle;
    return drawQuiz(user);
  }
  cycle.used.push(...selected);
  cycle.last=selected;
  return shuffled(selected);
}
function scoreText(){
  return ["pre","post"].map((k,i)=>!Number.isInteger(state.scores[k])?"":"Kuis "+(i?"akhir ":"awal ")+state.scores[k]+"/"+total).filter(Boolean).join("  ·  ");
}
function quiz(){
  const stage=Math.floor((state.cycle?.used?.length||0)%45/15)+1;
  const pending=state.missed?.length;
  show("Uji pemahamanmu",`<div class="eyebrow">Bank 45 soal · 6 topik</div>
    <p>Setiap sesi berisi 15 soal. Urutan soal dan pilihan jawaban diacak. Semua soal terpakai dalam tiga sesi baru.</p>
    <div class="setTrack" aria-label="Sesi berikutnya">${[1,2,3].map(n=>`<span class="${stage===n?'current':n<stage?'past':''}">Sesi ${n}</span>`).join("")}</div>
    <p>Kerjakan kuis awal sebelum belajar dan kuis akhir sesudahnya. Keduanya memakai rotasi yang sama.</p>
    <p class="positive">${scoreText()}</p>
    <div class="buttons">${btn("pre","Kuis awal")}${btn("post","Kuis akhir",true)}</div>
    ${pending?`<div class="mini">Ada ${pending} soal yang bisa kamu coba lagi.<button class="link" data-action="retry">Latih jawaban yang salah</button></div>`:""}
    <div class="mini"><b>Latihan adaptif</b><p>${profile?adaptiveText():"Masuk untuk berlatih sesuai riwayat jawabanmu."}</p><button class="link" data-action="adapt">${profile?"Mulai 8 soal":"Buka latihan adaptif"}</button></div>
    <p class="hint">Memulai kuis memakai satu sesi. Jika ditutup di tengah, skor sebelumnya tetap tersimpan. Latihan ulang dan adaptif terpisah dari rotasi kuis utama.</p>`);
}
function beginQuiz(key){
  if(key==="adaptive"&&!profile)return locked("adapt");
  phase=key;index=points=0;wrong=[];
  if(key==="retry"){
    round=shuffled((state.missed||[]).filter(validId));
    if(!round.length)return quiz();
  }else{
    round=key==="adaptive"?adaptiveSet(state):drawQuiz(state);
    save();
  }
  question();
}
function question(){
  answered=false;
  const [text,choices]=questions[round[index]];
  options=shuffled([0,1,2]);
  show(sessionLabels[phase],`<div class="row"><b>Soal ${index+1} dari ${round.length}</b><span>${points} benar</span></div>
    <progress aria-label="Progres kuis" value="${index+1}" max="${round.length}"></progress>
    <form id="question"><fieldset><legend>${text}</legend>${options.map((v,j)=>`<label class="option"><input type="radio" name="answer" value="${v}" required><span>${'ABC'[j]}. ${choices[v]}</span></label>`).join("")}</fieldset>
    <button class="btn" type="submit">Periksa jawaban</button></form>`);
}
function feedback(form){
  if(answered)return;
  answered=true;
  const id=round[index],[text,a,correct,why,num]=questions[id];
  const choice=Number(new FormData(form).get("answer")),right=choice===correct,last=index===round.length-1;
  if(!right)wrong.push(id);
  points+=Number(right);
  if(last){
    if(phase==="pre"||phase==="post")state.scores[phase]=points;
    logStudy(phase,points,round.length,round,wrong);
    state.missed=wrong.slice();
    save();
  }
  show(right?"Jawabanmu tepat!":"Yuk, pelajari lagi",`<div class="eyebrow">Soal ${index+1} / ${round.length} · Modul 0${num}</div><p>${text}</p>
    ${right?"":`<p>Pilihanmu · ${a[choice]}</p>`}<div class="mini"><b>${a[correct]}</b><p>${why}</p></div>
    <div class="buttons">${btn("advance",last?"Lihat hasil":"Soal berikutnya")}</div>`);
}
function result(){
  const {pre,post}=state.scores;
  const retry=phase==="retry";
  const breakdown=quota.map((_,m)=>{
    const count=round.filter(id=>questions[id][4]===m+1).length;
    const misses=wrong.filter(id=>questions[id][4]===m+1).length;
    return count?`<div class="row topicScore"><button class="link" data-action="read" data-id="${m}">${topics[m][0]}</button><strong class="${misses?"danger":"positive"}">${count-misses}/${count}</strong></div>`:"";
  }).join("");
  show("Hasil "+sessionLabels[phase].toLowerCase(),`<h3>${points} dari ${round.length} jawaban benar</h3>
   <p>${retry||phase==="adaptive"?"Skor kuis utama tetap. ":""}${scoreText()}</p>
   ${!retry&&phase!=="adaptive"&&pre!=null&&post!=null?`<p>${post===pre?"Kedua skor sama.":"Skor akhir "+Math.abs(post-pre)+" poin lebih "+(post>pre?"tinggi":"rendah")+" dari skor awal."} Soal tiap sesi berbeda sehingga perbandingan ini hanya gambaran belajar.</p>`:""}
   <div class="scoreGrid">${breakdown}</div>
   <p class="hint">Pilih topik untuk membuka modul. Skor ini hanya menggambarkan pemahaman materi.</p>
   ${profile?`<div class="mini"><b>Langkah berikutnya</b><p>${adaptiveText()}</p><button class="link" data-action="dashboard">Lihat dashboard</button></div>`:`<div class="mini"><b>Ingin menyimpan hasil ini?</b><p>Progres tamu hilang saat halaman dimuat ulang. Buat akun dan pilih pindahkan progres agar skor ini ikut tersimpan.</p><div class="buttons">${btn("register","Buat akun")}${btn("close","Lanjut sebagai tamu",true)}</div></div>`}
   <div class="buttons">${btn("adapt","Latihan adaptif")}${wrong.length?btn("retry","Ulangi "+wrong.length+" soal yang salah"):btn("remind","Atur pengingat")}${btn("quiz","Pilih kuis",true)}</div>`);
}
