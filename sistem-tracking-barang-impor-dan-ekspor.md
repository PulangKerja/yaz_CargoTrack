# Sistem Tracking Barang Impor dan Ekspor

## Latar Belakang dan Tujuan

### Latar Belakang

Proses impor dan ekspor melibatkan banyak tahap, pihak, dokumen, dan sistem terpisah. Alur dimulai dari pembuatan Purchase Order (PO), persiapan barang, pemesanan transportasi, keberangkatan, transit, kedatangan, proses kepabeanan, pengiriman darat, penerimaan, hingga barang tercatat masuk gudang.

Informasi pada setiap tahap sering tersebar di email, spreadsheet, aplikasi logistik, portal perusahaan pelayaran, sistem kepabeanan, dan sistem gudang. Kondisi ini menimbulkan masalah berikut:

- Status pengiriman tidak tersedia dalam satu sumber informasi.
- Pembaruan bergantung pada komunikasi manual dengan pemasok, freight forwarder, broker kepabeanan, transporter, dan tim gudang.
- Nomor PO, shipment, kontainer, dokumen, deklarasi kepabeanan, dan penerimaan gudang sulit ditelusuri sebagai satu rangkaian.
- Estimasi waktu keberangkatan dan kedatangan tidak konsisten atau terlambat diperbarui.
- Risiko keterlambatan baru diketahui setelah berdampak pada produksi, penjualan, atau persediaan.
- Dokumen wajib dapat terlambat, tidak lengkap, kedaluwarsa, atau menggunakan versi salah.
- Durasi proses kepabeanan dan penyebab penahanan sulit diukur.
- Biaya tambahan seperti demurrage, detention, storage, dan penalti sulit dicegah.
- Rekonsiliasi antara jumlah dipesan, dikirim, diterima, dan masuk gudang memerlukan pekerjaan manual.
- Riwayat perubahan status dan pihak yang melakukan perubahan tidak selalu tersedia untuk audit.

Ketiadaan visibilitas ujung ke ujung menghambat pengambilan keputusan, meningkatkan biaya operasional, dan memperbesar risiko gangguan rantai pasok. Sistem Tracking Barang Impor dan Ekspor dibutuhkan sebagai pusat pemantauan proses dan data lintas fungsi.

### Tujuan Bisnis

Sistem bertujuan:

1. Menyediakan visibilitas ujung ke ujung sejak PO dibuat sampai barang masuk gudang.
2. Menyatukan status, milestone, dokumen, jadwal, dan pihak terkait dalam satu sistem.
3. Mempercepat identifikasi keterlambatan, hambatan kepabeanan, kekurangan dokumen, dan selisih barang.
4. Mengurangi komunikasi manual dan pencatatan berulang.
5. Mendukung perencanaan persediaan, produksi, penjualan, penerimaan, dan kapasitas gudang.
6. Mengurangi biaya akibat keterlambatan, penyimpanan pelabuhan, demurrage, detention, dan penalti.
7. Menyediakan data historis yang konsisten untuk evaluasi pemasok, forwarder, broker, transporter, rute, dan pelabuhan.
8. Memperkuat kontrol, kepatuhan, dan kesiapan audit melalui histori aktivitas dan perubahan data.
9. Menyediakan dasar integrasi dengan sistem ERP, transportasi, kepabeanan, dan gudang.

### Hasil yang Diharapkan

Sistem menghasilkan kemampuan berikut:

- Pelacakan berdasarkan PO, shipment, invoice, Bill of Lading, Air Waybill, kontainer, deklarasi kepabeanan, atau penerimaan gudang.
- Tampilan status terkini dan milestone setiap pengiriman.
- Perbandingan jadwal rencana dengan realisasi.
- Peringatan untuk keterlambatan, dokumen belum lengkap, masa berlaku dokumen, penahanan, dan tenggat biaya.
- Hubungan data antara barang yang dipesan, dikirim, tiba, diterima, dan dibukukan ke gudang.
- Dasbor operasional dan manajemen berdasarkan negara, pemasok, moda transportasi, rute, pelabuhan, gudang, dan status.
- Rekam audit untuk perubahan status, data, dokumen, dan pengguna.
- Laporan lead time, ketepatan waktu, hambatan proses, dan pengecualian.

### Manfaat

#### Manfaat Operasional

- Tim logistik memantau seluruh shipment tanpa menggabungkan data manual.
- Tim pengadaan mengetahui dampak keterlambatan pemasok terhadap PO.
- Tim kepabeanan melihat kesiapan dokumen dan progres clearance.
- Tim gudang memperoleh perkiraan kedatangan untuk menyiapkan ruang, tenaga, dan jadwal bongkar.
- Tim produksi dan penjualan menerima informasi ketersediaan barang lebih cepat.
- Manajemen melihat risiko dan kinerja rantai pasok melalui data seragam.

#### Manfaat Finansial

- Penurunan biaya demurrage, detention, storage, dan pengiriman darurat.
- Pengurangan pekerjaan administratif dan rekonsiliasi manual.
- Perencanaan modal kerja dan persediaan lebih akurat.
- Klaim terhadap pemasok atau penyedia logistik didukung bukti waktu dan histori status.

#### Manfaat Kepatuhan

- Dokumen perdagangan dan kepabeanan tersimpan serta tertaut ke transaksi terkait.
- Perubahan data memiliki identitas pengguna, waktu, dan nilai perubahan.
- Akses data dibatasi berdasarkan peran dan kewenangan.
- Riwayat transaksi tersedia untuk audit internal maupun eksternal.

### Indikator Sukses

Keberhasilan sistem diukur dengan indikator berikut. Nilai target ditetapkan pada fase baseline dan persetujuan bisnis.

| Indikator                    | Definisi                                                                             |
| ---------------------------- | ------------------------------------------------------------------------------------ |
| Cakupan pelacakan            | Persentase shipment aktif yang tercatat dari PO sampai penerimaan gudang             |
| Kelengkapan milestone        | Persentase milestone wajib yang memiliki status dan waktu aktual                     |
| Ketepatan pembaruan          | Persentase perubahan status yang tercatat dalam batas waktu operasional              |
| Akurasi status               | Persentase status sistem yang sesuai dengan bukti atau sumber resmi                  |
| Visibilitas ETA              | Persentase shipment aktif yang memiliki estimasi kedatangan terbaru                  |
| Waktu deteksi keterlambatan  | Selisih waktu antara kejadian risiko dan pencatatan atau notifikasi                  |
| Waktu clearance              | Durasi dari kedatangan atau pengajuan dokumen sampai barang mendapat izin keluar     |
| Ketepatan waktu pengiriman   | Persentase shipment yang mencapai milestone sesuai jadwal                            |
| Kelengkapan dokumen          | Persentase shipment dengan seluruh dokumen wajib tersedia sebelum tenggat            |
| Rekonsiliasi kuantitas       | Persentase PO tanpa selisih antara jumlah dikirim, diterima, dan masuk gudang        |
| Biaya pengecualian           | Nilai demurrage, detention, storage, penalti, dan biaya darurat per shipment         |
| Penggunaan sistem            | Persentase pengguna sasaran yang aktif dan menyelesaikan proses melalui sistem       |
| Pengurangan pekerjaan manual | Penurunan waktu untuk kompilasi status, laporan, dan rekonsiliasi                    |
| Ketersediaan audit trail     | Persentase perubahan kritis yang memiliki rekam pengguna, waktu, dan nilai perubahan |

Sistem dinilai berhasil bila menjadi sumber utama status operasional, meningkatkan ketepatan data, mempercepat penanganan pengecualian, dan menurunkan biaya keterlambatan tanpa menambah beban administrasi yang tidak perlu.

### Batas Sistem

#### Dalam Cakupan

- Pencatatan atau penerimaan data PO yang relevan untuk pelacakan.
- Pembentukan shipment dari satu atau beberapa PO atau baris PO.
- Dukungan proses impor dan ekspor.
- Pelacakan moda laut, udara, dan darat sesuai kebutuhan bisnis.
- Pencatatan pemasok, pembeli, forwarder, carrier, broker kepabeanan, transporter, pelabuhan, bandara, dan gudang.
- Pengelolaan jadwal, rute, moda, nomor kontainer, vessel, voyage, flight, dan referensi transportasi.
- Pelacakan milestone sejak kesiapan barang sampai barang masuk gudang.
- Pengelolaan metadata dan lampiran dokumen perdagangan, transportasi, serta kepabeanan.
- Pencatatan status proses kepabeanan, inspeksi, penahanan, pelepasan, dan izin keluar.
- Pencatatan penerimaan barang, selisih kuantitas, kerusakan, dan status masuk gudang.
- Notifikasi, eskalasi, dasbor, pencarian, filter, dan laporan.
- Rekam audit dan kontrol akses berbasis peran.
- Integrasi dengan sistem internal atau eksternal melalui API, pertukaran berkas, atau input manual terkontrol.

#### Di Luar Cakupan

- Pembuatan dan persetujuan komersial PO jika sudah ditangani ERP atau sistem pengadaan.
- Perhitungan akuntansi penuh, pembayaran pemasok, dan pencatatan buku besar.
- Pelaksanaan deklarasi kepabeanan langsung ke sistem pemerintah, kecuali tersedia integrasi resmi dan disetujui.
- Optimasi rute transportasi secara otomatis.
- Pengadaan jasa freight, tender carrier, dan negosiasi tarif.
- Pengendalian fisik kendaraan, kapal, pesawat, atau perangkat pelacak.
- Operasi detail gudang seperti penentuan bin, picking, packing, dan stock opname.
- Penjaminan kebenaran data dari pihak eksternal di luar validasi teknis dan aturan bisnis.
- Penggantian ERP, Warehouse Management System, Transport Management System, atau portal kepabeanan.

### Titik Awal dan Akhir Proses

Batas proses utama:

1. Proses dimulai saat PO yang memerlukan pengiriman impor atau ekspor tersedia untuk dilacak.
2. Sistem menghubungkan PO dengan shipment, dokumen, jadwal, pihak, dan milestone terkait.
3. Proses mencakup keberangkatan, perjalanan, kedatangan, kepabeanan, pengeluaran barang, dan pengiriman ke tujuan.
4. Proses berakhir saat penerimaan selesai dan barang berhasil tercatat masuk gudang, termasuk pencatatan selisih atau pengecualian yang belum ditutup.

Untuk ekspor yang tidak berakhir di gudang internal, titik akhir dapat berupa bukti serah terima ke pelanggan atau lokasi tujuan yang telah ditentukan.

### Prinsip Batas Tanggung Jawab

Sistem berfungsi sebagai sumber visibilitas, koordinasi, dan bukti proses. Sistem tidak menggantikan otoritas data resmi milik ERP, sistem kepabeanan, carrier, atau sistem gudang. Jika terdapat perbedaan data, sumber otoritatif ditentukan per jenis data dan dicatat dalam aturan integrasi serta tata kelola data.

## Pengguna dan Hak Akses

Sistem menggunakan **Role-Based Access Control (RBAC)**. Hak akses ditentukan oleh peran, organisasi, lokasi, dan cakupan data pengguna.

### Prinsip Akses

- **Least privilege:** pengguna hanya mendapat akses minimum untuk tugasnya.
- **Need-to-know:** data harga, biaya, pajak, dan dokumen sensitif dibatasi.
- **Segregation of duties:** pembuat transaksi tidak boleh menyetujui transaksi sendiri.
- **Scope-based access:** pengguna hanya melihat data organisasi, pemasok, negara, gudang, atau shipment yang ditugaskan.
- **Deny by default:** akses ditolak jika hak tidak diberikan secara eksplisit.
- **Auditability:** login, perubahan data, persetujuan, unggahan, unduhan, dan ekspor data dicatat.
- **Time-bound access:** akses pihak eksternal memiliki tanggal kedaluwarsa.
- **Data minimization:** data pribadi dan finansial hanya tampil sesuai kebutuhan kerja.

### Model Hak Akses

Setiap akun memiliki:

- Satu atau beberapa peran.
- Organisasi asal.
- Cakupan unit bisnis.
- Cakupan lokasi atau gudang.
- Cakupan negara atau wilayah.
- Daftar PO atau shipment yang ditugaskan, bila diperlukan.
- Batas nilai persetujuan, bila berlaku.
- Status akun dan masa berlaku akses.

Jika pengguna memiliki beberapa peran, hak akses digabung. Larangan eksplisit dan aturan segregasi tugas tetap mengalahkan hak gabungan.

### Tingkat Akses

| Tingkat    | Hak                                                    |
| ---------- | ------------------------------------------------------ |
| Tidak ada  | Data dan fungsi tidak terlihat                         |
| Lihat      | Melihat daftar dan detail                              |
| Buat       | Membuat data baru                                      |
| Ubah       | Mengubah data sesuai status dan cakupan                |
| Unggah     | Mengunggah dokumen atau bukti                          |
| Verifikasi | Memeriksa kelengkapan dan keabsahan data               |
| Setujui    | Menyetujui atau menolak transaksi                      |
| Eksekusi   | Menjalankan tindakan operasional atau perubahan status |
| Ekspor     | Mengunduh data dalam format laporan                    |
| Kelola     | Mengatur konfigurasi, pengguna, atau referensi         |

### Matriks Hak Akses Utama

Keterangan:

- **V:** lihat
- **C:** buat
- **U:** ubah
- **A:** setujui atau verifikasi
- **X:** eksekusi proses
- **M:** kelola
- **S:** terbatas pada data yang ditugaskan
- **—:** tidak memiliki akses

| Modul                  | Procurement | Logistics | Supplier | Freight Forwarder | Customs Broker | Warehouse |  Finance | Admin | Manajemen |
| ---------------------- | ----------: | --------: | -------: | ----------------: | -------------: | --------: | -------: | ----: | --------: |
| Purchase Order         |       C/U/A |         V |      V/S |               V/S |            V/S |         V |        V |     M |         V |
| Kesiapan barang        |           V |         V |    C/U/S |               V/S |              — |         — |        — |     M |         V |
| Booking pengiriman     |           V |     C/U/A |      V/S |             C/U/S |            V/S |         V |        V |     M |         V |
| Shipment dan milestone |           V |     C/U/X |      V/S |           C/U/X/S |          V/U/S |         V |        V |     M |         V |
| Dokumen perdagangan    |       C/U/A |     C/U/A |    C/U/S |             C/U/S |          V/U/S |         V |        V |     M |         V |
| Proses kepabeanan      |           V |       V/U |      V/S |             V/U/S |        C/U/X/S |         V |      V/A |     M |         V |
| Penerimaan barang      |           V |       V/U |        — |               V/S |              — |     C/U/X |        V |     M |         V |
| Putaway gudang         |           V |         V |        — |                 — |              — |     C/U/X |        V |     M |         V |
| Biaya dan invoice      |           V |       V/U |      V/S |             C/U/S |          C/U/S |         V |  C/U/A/X |     M |         V |
| Klaim dan selisih      |         C/U |       C/U |    V/U/S |             V/U/S |          V/U/S |       C/U |      V/A |     M |         V |
| Laporan operasional    |           V |         V |      V/S |               V/S |            V/S |         V |        V |     M |         V |
| Laporan finansial      |    Terbatas |  Terbatas |        — |                 — |              — |         — |      V/A |     M |         V |
| Dashboard manajemen    |           V |         V |        — |                 — |              — |         V |        V |     M |         V |
| Pengguna dan peran     |           — |         — |        — |                 — |              — |         — |        — |     M |         — |
| Konfigurasi sistem     |           — |         — |        — |                 — |              — |         — |        — |     M |         — |
| Audit log              |           — |  Terbatas |        — |                 — |              — |         — | Terbatas |     M |         V |

Hak pada tabel tetap dibatasi status dokumen, cakupan organisasi, penugasan, dan batas persetujuan.

### Procurement

Bertanggung jawab atas PO, pemasok, kesiapan barang, dan kelengkapan dokumen komersial.

**Hak akses:**

- Membuat dan mengubah draft PO.
- Mengajukan PO untuk persetujuan.
- Menyetujui PO sesuai batas nilai dan kebijakan.
- Mengirim PO yang telah disetujui kepada supplier.
- Melihat status produksi, kesiapan barang, shipment, kepabeanan, dan penerimaan.
- Mengelola commercial invoice, packing list, certificate of origin, dan dokumen produk.
- Meminta perbaikan data atau dokumen kepada supplier.
- Mencatat perubahan kuantitas, harga, jadwal, dan incoterm melalui revisi PO.
- Membuat dan memantau klaim kekurangan, kerusakan, atau ketidaksesuaian barang.
- Mengakses harga pembelian pada PO dalam cakupan unit bisnisnya.

**Batasan:**

- Tidak dapat mengubah milestone pengangkutan aktual.
- Tidak dapat menetapkan hasil pemeriksaan kepabeanan.
- Tidak dapat mengonfirmasi penerimaan atau putaway gudang.
- Tidak dapat membayar invoice.
- Tidak dapat menyetujui PO yang dibuat sendiri.

### Logistics

Bertanggung jawab atas perencanaan pengiriman, booking, koordinasi pihak eksternal, dan monitoring shipment.

**Hak akses:**

- Membuat rencana pengiriman dari PO yang telah disetujui.
- Menggabungkan atau memecah shipment sesuai aturan operasional.
- Menunjuk freight forwarder dan customs broker dari daftar aktif.
- Membuat, mengubah, dan menyetujui booking.
- Mengelola moda transportasi, rute, kontainer, vessel atau flight, ETD, ETA, dan jadwal transit.
- Memperbarui milestone internal.
- Memverifikasi milestone yang dikirim pihak eksternal.
- Mengelola nomor Bill of Lading, Air Waybill, container, seal, dan manifest.
- Memantau keterlambatan, demurrage, detention, dan exception.
- Mengunggah dokumen transportasi.
- Mengajukan koreksi data shipment.
- Melihat estimasi biaya logistik dan status invoice.

**Batasan:**

- Tidak dapat mengubah nilai PO yang telah disetujui.
- Tidak dapat menetapkan pembayaran invoice.
- Tidak dapat menyelesaikan proses kepabeanan atas nama customs broker.
- Perubahan shipment setelah keberangkatan wajib menyimpan alasan dan riwayat.

### Supplier

Pengguna eksternal. Akses hanya untuk PO dan shipment yang ditugaskan kepada organisasinya.

**Hak akses:**

- Melihat PO yang diterbitkan kepadanya.
- Mengonfirmasi penerimaan PO.
- Menerima, menolak, atau mengusulkan perubahan tanggal kesiapan barang.
- Memperbarui status produksi dan kesiapan barang.
- Mengisi detail kemasan, berat, volume, HS Code usulan, dan negara asal.
- Mengunggah commercial invoice, packing list, certificate of origin, foto barang, dan dokumen pendukung.
- Menanggapi permintaan koreksi.
- Melihat status booking dan pickup yang relevan.
- Menanggapi klaim terkait barangnya.

**Batasan:**

- Tidak dapat melihat supplier lain.
- Tidak dapat melihat margin, anggaran internal, biaya freight, bea, pajak, atau invoice pihak lain.
- Tidak dapat mengubah PO yang diterbitkan.
- Tidak dapat menetapkan HS Code final atau keputusan kepabeanan.
- Tidak dapat melihat catatan internal.
- Dokumen hanya dapat diubah sebelum dikunci atau diverifikasi; revisi berikutnya membuat versi baru.

### Freight Forwarder

Pengguna eksternal. Akses terbatas pada shipment yang ditugaskan.

**Hak akses:**

- Melihat detail shipment, pickup, shipper, consignee, dan cargo yang diperlukan.
- Mengonfirmasi atau mengubah usulan booking.
- Mengisi carrier, vessel atau flight, voyage, rute, cut-off, ETD, dan ETA.
- Memperbarui milestone pickup, gate-in, departure, transshipment, arrival, dan delivery.
- Mengelola nomor booking, Bill of Lading, Air Waybill, container, dan seal.
- Mengunggah booking confirmation, draft dan final transport document, arrival notice, serta proof of delivery.
- Mengirim estimasi dan invoice biaya pengangkutan.
- Mencatat exception, keterlambatan, rollover, kerusakan, atau kehilangan.

**Batasan:**

- Tidak dapat melihat harga barang atau syarat pembayaran supplier kecuali diperlukan pada dokumen pengangkutan.
- Tidak dapat mengubah PO.
- Tidak dapat mengubah data kepabeanan final.
- Tidak dapat melihat shipment milik forwarder lain.
- Milestone kritis dapat memerlukan verifikasi Logistics.

### Customs Broker

Pengguna eksternal. Akses terbatas pada deklarasi dan shipment yang ditugaskan.

**Hak akses:**

- Melihat data cargo dan dokumen yang dibutuhkan untuk customs clearance.
- Mengisi atau mengusulkan HS Code, customs value, negara asal, fasilitas, dan klasifikasi kepabeanan.
- Membuat draft deklarasi impor atau ekspor.
- Mengunggah nomor dan dokumen deklarasi.
- Memperbarui status submission, pemeriksaan, permintaan dokumen, penetapan, pembayaran, dan release.
- Mengunggah bukti bayar, surat persetujuan pengeluaran, hasil pemeriksaan, dan dokumen regulator.
- Mencatat temuan, risiko, kekurangan dokumen, dan kebutuhan tindakan.
- Mengajukan estimasi bea, pajak, denda, serta biaya broker.

**Batasan:**

- Tidak dapat mengubah PO, harga kontrak, atau dokumen sumber tanpa proses koreksi.
- Tidak dapat menyetujui pembayaran.
- Tidak dapat melihat shipment yang tidak ditugaskan.
- Perubahan setelah deklarasi dikirim wajib membuat revisi dan audit trail.
- HS Code usulan tidak dianggap final sebelum diverifikasi sesuai kewenangan internal.

### Warehouse

Bertanggung jawab atas penerimaan fisik, inspeksi, dan putaway.

**Hak akses:**

- Melihat jadwal kedatangan dan advance shipping notice.
- Melihat packing list dan data kemasan yang diperlukan.
- Membuat appointment bongkar.
- Mencatat gate-in dan waktu kedatangan.
- Memindai barcode, QR code, nomor pallet, carton, atau serial.
- Mencatat kuantitas diterima, ditolak, rusak, kurang, atau lebih.
- Mengunggah foto dan bukti kondisi barang.
- Membuat goods receipt.
- Mencatat hasil inspeksi dan karantina.
- Menetapkan lokasi putaway sesuai gudang yang ditugaskan.
- Menyelesaikan penerimaan dan putaway.
- Membuat laporan discrepancy.

**Batasan:**

- Tidak dapat mengubah PO, shipment, harga, atau dokumen kepabeanan.
- Tidak dapat menerima barang untuk gudang di luar cakupannya.
- Goods receipt yang telah diposting hanya dapat dikoreksi melalui reversal atau adjustment berotorisasi.
- Pengguna yang mencatat penerimaan tidak boleh menyetujui adjustment bernilai material.

### Finance

Bertanggung jawab atas validasi biaya, invoice, pajak, pembayaran, dan rekonsiliasi.

**Hak akses:**

- Melihat PO, shipment, penerimaan, kontrak biaya, dan dokumen pendukung.
- Mencatat invoice supplier, freight forwarder, customs broker, carrier, dan pihak lain.
- Melakukan pencocokan PO, penerimaan, dan invoice.
- Memverifikasi bea masuk, pajak, freight, insurance, storage, demurrage, dan detention.
- Mengelola cost allocation dan landed cost.
- Menyetujui invoice sesuai batas nilai.
- Menetapkan status siap bayar, dibayar, ditolak, atau disengketakan.
- Mencatat referensi pembayaran.
- Melakukan rekonsiliasi estimasi dan aktual.
- Mengakses laporan finansial dan ekspor data akuntansi.
- Menahan pembayaran saat dokumen atau persetujuan belum lengkap.

**Batasan:**

- Tidak dapat mengubah kuantitas penerimaan fisik.
- Tidak dapat mengubah milestone pengiriman.
- Tidak dapat menyetujui invoice yang dibuat atau diverifikasi sendiri.
- Data rekening bank tidak dapat diubah melalui transaksi invoice; perubahan memakai proses master data terpisah dan persetujuan ganda.

### Admin

Bertanggung jawab atas administrasi teknis dan konfigurasi. Peran ini bukan pemilik transaksi bisnis.

**Hak akses:**

- Membuat, mengaktifkan, menonaktifkan, dan mengunci akun.
- Menetapkan peran, organisasi, lokasi, serta cakupan akses.
- Mengelola integrasi identitas, Single Sign-On, dan Multi-Factor Authentication.
- Mengelola master data teknis, tipe dokumen, status, notifikasi, dan parameter sistem.
- Mengelola konfigurasi integrasi API tanpa membuka secret ke pengguna biasa.
- Melihat audit log lengkap.
- Menjalankan pemulihan akses sesuai prosedur.
- Mengelola retensi data dan kebijakan sesi.
- Menjalankan koreksi administratif yang disetujui dan tercatat.

**Batasan:**

- Tidak boleh menyetujui PO, booking, deklarasi, penerimaan, invoice, atau pembayaran.
- Tidak boleh mengubah transaksi bisnis untuk melewati alur persetujuan.
- Akses ke isi dokumen sensitif hanya untuk dukungan yang disetujui, berbatas waktu, dan diaudit.
- Perubahan peran istimewa memerlukan persetujuan admin kedua atau pemilik sistem.
- Admin tidak dapat menghapus audit log.

### Manajemen

Bertanggung jawab atas pengawasan kinerja, risiko, dan keputusan eskalasi.

**Hak akses:**

- Melihat dashboard lintas unit sesuai mandat.
- Melihat status PO, shipment, customs clearance, penerimaan, dan landed cost.
- Melihat KPI supplier, freight forwarder, customs broker, dan warehouse.
- Melihat exception, keterlambatan, klaim, biaya tambahan, dan risiko kepatuhan.
- Mengakses laporan tren, forecast kedatangan, aging, dan performa.
- Melakukan drill-down ke transaksi sesuai klasifikasi data.
- Menyetujui transaksi bernilai tinggi jika masuk matriks kewenangan.
- Melihat audit trail untuk kebutuhan pengawasan.
- Mengekspor laporan agregat.

**Batasan:**

- Akses default bersifat baca.
- Tidak dapat mengubah data operasional.
- Data sensitif personal, rekening bank, dan secret integrasi tetap disamarkan.
- Hak persetujuan harus ditetapkan terpisah berdasarkan jabatan dan batas nilai.

### Cakupan Data

Hak peran selalu digabung dengan cakupan berikut:

| Cakupan         | Contoh                                                 |
| --------------- | ------------------------------------------------------ |
| Organisasi      | Supplier hanya melihat data perusahaannya              |
| Unit bisnis     | Procurement hanya melihat PO unit tertentu             |
| Legal entity    | Finance memproses invoice untuk badan hukum tertentu   |
| Negara          | Customs Broker menangani deklarasi negara tertentu     |
| Lokasi          | Warehouse hanya mengakses gudang yang ditugaskan       |
| Shipment        | Forwarder hanya melihat shipment yang diberikan        |
| Nilai transaksi | Persetujuan dibatasi nominal dan mata uang             |
| Jenis barang    | Barang terkendali dibatasi ke pengguna berotorisasi    |
| Waktu           | Akses proyek atau pihak eksternal kedaluwarsa otomatis |

### Hak Akses Berdasarkan Status

Perubahan data dibatasi oleh status proses:

- **Draft:** pembuat dan peran terkait dapat mengubah.
- **Submitted:** perubahan dibatasi; koreksi mengembalikan transaksi ke draft atau membuat revisi.
- **Approved:** data utama dikunci; perubahan memerlukan revisi dan persetujuan ulang.
- **In Transit:** data shipment aktual dapat diperbarui; data PO tetap terkunci.
- **Customs Submitted:** data deklarasi dikunci; koreksi memakai amendment.
- **Received:** penerimaan terkunci; koreksi memakai reversal atau adjustment.
- **Closed:** transaksi hanya dapat dilihat; pembukaan kembali memerlukan otorisasi.
- **Cancelled:** transaksi tidak dapat diproses; alasan dan pemberi persetujuan wajib dicatat.

### Segregasi Tugas

Sistem wajib mencegah konflik berikut:

- Pembuat PO menyetujui PO yang sama.
- Pembuat booking menyetujui booking yang sama jika kebijakan memerlukan pemeriksa kedua.
- Pembuat invoice menyetujui invoice yang sama.
- Pengubah rekening bank supplier menyetujui perubahan tersebut.
- Pencatat penerimaan menyetujui adjustment material atas penerimaan yang sama.
- Pengusul pembayaran mengeksekusi dan merekonsiliasi pembayaran yang sama tanpa kontrol tambahan.
- Admin memberikan hak istimewa kepada dirinya sendiri tanpa persetujuan kedua.

Konflik terdeteksi saat pemberian peran dan saat transaksi dijalankan. Pengecualian memerlukan alasan, persetujuan berwenang, masa berlaku, dan audit log.

### Persetujuan Berjenjang

Persetujuan dapat ditentukan oleh:

- Nilai transaksi.
- Mata uang.
- Unit bisnis.
- Legal entity.
- Negara asal atau tujuan.
- Jenis barang.
- Tingkat risiko.
- Deviasi harga atau kuantitas.
- Biaya tambahan.
- Status kepatuhan dokumen.

Delegasi persetujuan harus memiliki pemberi delegasi, penerima, cakupan, alasan, tanggal mulai, dan tanggal akhir. Delegasi tidak menghapus tanggung jawab audit.

### Akses Dokumen dan Data Sensitif

| Data                      | Akses utama                                                      |
| ------------------------- | ---------------------------------------------------------------- |
| Harga dan syarat PO       | Procurement, Finance, Manajemen berwenang                        |
| Dokumen transportasi      | Logistics, Forwarder, Customs Broker, Warehouse sesuai kebutuhan |
| Deklarasi kepabeanan      | Logistics, Customs Broker, Finance, Manajemen berwenang          |
| Rekening bank             | Finance terbatas; Admin tidak melihat nilai penuh                |
| Biaya dan invoice         | Finance; Logistics atau Procurement terbatas sesuai jenis biaya  |
| Foto kerusakan            | Warehouse, Procurement, Logistics, pihak eksternal terkait       |
| Catatan internal          | Pengguna internal sesuai peran                                   |
| Secret API dan kredensial | Sistem pengelola secret; tidak ditampilkan ke pengguna           |
| Audit log                 | Admin, auditor, dan Manajemen berwenang                          |

Dokumen sensitif memakai kontrol unduh, watermark bila diperlukan, masa berlaku tautan, dan pencatatan aktivitas.

### Pengguna Eksternal

Supplier, Freight Forwarder, dan Customs Broker wajib:

- Memakai akun individual; akun bersama dilarang.
- Mengaktifkan Multi-Factor Authentication.
- Mengakses hanya transaksi yang ditugaskan.
- Memiliki sponsor internal.
- Memiliki tanggal kedaluwarsa akses.
- Menyetujui ketentuan penggunaan dan kerahasiaan.
- Menjalani tinjauan akses berkala.
- Kehilangan akses otomatis saat kontrak, penugasan, atau masa berlaku berakhir.

### Audit dan Pemantauan

Sistem mencatat:

- Login berhasil dan gagal.
- Perubahan akun, peran, dan cakupan.
- Pembuatan, perubahan, persetujuan, penolakan, pembatalan, dan pembukaan kembali transaksi.
- Nilai sebelum dan sesudah perubahan penting.
- Unggah, unduh, penghapusan logis, dan versi dokumen.
- Ekspor laporan dan data.
- Perubahan master data.
- Delegasi dan penggunaan akses darurat.
- Aktivitas API atas nama pengguna atau sistem.

Audit log bersifat append-only, memiliki timestamp, identitas pelaku, sumber akses, objek, tindakan, dan alasan. Retensi mengikuti kebijakan perusahaan dan regulasi.

### Siklus Hidup Akses

1. Atasan atau sponsor mengajukan akses.
2. Pemilik data menyetujui peran dan cakupan.
3. Admin atau sistem identitas membuat akses.
4. Pengguna melakukan aktivasi dan Multi-Factor Authentication.
5. Sistem meninjau akses secara berkala.
6. Perubahan jabatan memicu penyesuaian akses.
7. Akun dinonaktifkan saat pengguna keluar, kontrak berakhir, atau sponsor mencabut akses.
8. Hak, token, sesi aktif, dan akses API dicabut.
9. Riwayat transaksi tetap mempertahankan identitas pengguna.

### Akses Darurat

Akses darurat hanya untuk insiden operasional kritis.

- Memerlukan alasan dan tiket insiden.
- Memiliki durasi pendek dan kedaluwarsa otomatis.
- Tidak boleh dipakai untuk melewati persetujuan bisnis.
- Semua aktivitas direkam dan ditinjau setelah penggunaan.
- Pengguna terkait dan pemilik sistem menerima notifikasi.
- Perpanjangan memerlukan persetujuan baru.

## Ruang Lingkup Produk

### Tujuan

Sistem menyediakan satu sumber data untuk melacak barang impor dan ekspor sejak Purchase Order (PO) dibuat hingga barang diterima dan dicatat masuk gudang. Sistem membantu tim operasional memantau progres, dokumen, biaya, risiko keterlambatan, dan penyelesaian kepabeanan.

### Pengguna Utama

- Tim purchasing
- Tim ekspor-impor
- Tim logistik
- Tim kepabeanan
- Tim gudang
- Tim keuangan
- Manajer operasional
- Administrator sistem
- Mitra eksternal terbatas, seperti freight forwarder dan customs broker

### Alur Proses yang Dicakup

1. Pengguna membuat atau mengimpor PO.
2. Pengguna membentuk shipment dari satu atau beberapa PO atau item PO.
3. Tim mengunggah dan memverifikasi dokumen pengiriman.
4. Sistem mencatat milestone, status, lokasi, serta ETA.
5. Tim memantau proses pengiriman dan menerima notifikasi penyimpangan.
6. Tim mencatat proses customs clearance beserta dokumen dan biayanya.
7. Gudang mencatat penerimaan fisik, selisih, dan kerusakan.
8. Sistem menutup shipment setelah seluruh barang dan proses terkait selesai.
9. Pengguna menelusuri histori dan membuat laporan operasional.

### Fitur MVP

#### 1. Pengelolaan Purchase Order

- Membuat, melihat, mengubah, dan membatalkan PO.
- Mengimpor PO dari file terstruktur.
- Menyimpan nomor PO, pemasok, pembeli, negara asal, negara tujuan, incoterm, mata uang, dan tanggal penting.
- Mengelola item PO, kuantitas, satuan, harga, berat, volume, serta kode HS.
- Mencatat kuantitas yang sudah dikirim, diterima, dan masih terbuka.
- Menghubungkan satu PO ke beberapa shipment.
- Menggabungkan item dari beberapa PO ke satu shipment.
- Mencegah kuantitas shipment melebihi kuantitas PO tanpa otorisasi.

#### 2. Pengelolaan Shipment

- Membuat dan memperbarui shipment impor atau ekspor.
- Mendukung moda laut, udara, dan darat.
- Menyimpan nomor shipment, nomor kontainer, nomor seal, Bill of Lading, Air Waybill, vessel atau flight, carrier, forwarder, dan customs broker.
- Menyimpan pelabuhan atau bandara asal, transit, dan tujuan.
- Mencatat tanggal keberangkatan dan kedatangan terencana maupun aktual.
- Mendukung partial shipment, split shipment, dan konsolidasi beberapa PO.
- Menutup atau membatalkan shipment dengan alasan dan jejak audit.

#### 3. Pengelolaan Dokumen

- Mengunggah, melihat, mengunduh, dan mengelompokkan dokumen.
- Mendukung dokumen seperti:
  - Purchase Order
  - Commercial Invoice
  - Packing List
  - Bill of Lading
  - Air Waybill
  - Certificate of Origin
  - Insurance Certificate
  - Dokumen perizinan
  - Deklarasi kepabeanan
  - Bukti pembayaran
  - Delivery Order
  - Goods Receipt
- Menyimpan nomor dokumen, tanggal terbit, tanggal kedaluwarsa, penerbit, dan versi.
- Menandai dokumen wajib, tersedia, belum tersedia, kedaluwarsa, atau perlu revisi.
- Menghubungkan dokumen ke PO, shipment, customs clearance, atau penerimaan gudang.
- Membatasi akses dokumen berdasarkan peran.

#### 4. Milestone dan Status

- Menyediakan milestone standar:
  - PO dibuat
  - PO dikonfirmasi pemasok
  - Barang siap dikirim
  - Booking dibuat
  - Dokumen lengkap
  - Berangkat dari asal
  - Tiba di titik transit
  - Tiba di negara tujuan
  - Customs clearance dimulai
  - Customs clearance selesai
  - Barang keluar dari pelabuhan atau bandara
  - Barang tiba di gudang
  - Penerimaan selesai
  - Shipment ditutup
- Menyimpan waktu terencana, estimasi, dan aktual untuk setiap milestone.
- Menampilkan status tingkat PO, shipment, customs clearance, dan penerimaan.
- Menandai status terlambat, tertahan, bermasalah, selesai, atau dibatalkan.
- Mendukung catatan dan lampiran pada perubahan milestone.

#### 5. ETA dan Pemantauan Keterlambatan

- Menyimpan ETA awal dan ETA terbaru.
- Memperbarui ETA secara manual pada MVP.
- Membandingkan ETA dengan jadwal target.
- Menghitung deviasi waktu per milestone.
- Menandai shipment berisiko terlambat atau sudah terlambat.
- Menampilkan shipment mendatang berdasarkan rentang tanggal kedatangan.
- Menyimpan alasan perubahan ETA untuk audit.

#### 6. Notifikasi

- Mengirim notifikasi dalam aplikasi dan email.
- Memicu notifikasi untuk:
  - Milestone terlambat
  - ETA berubah
  - Dokumen wajib belum tersedia
  - Dokumen mendekati kedaluwarsa
  - Customs clearance tertahan
  - Biaya melebihi estimasi
  - Barang tiba dan menunggu penerimaan
  - Selisih atau kerusakan saat penerimaan
- Menentukan penerima berdasarkan peran dan penanggung jawab.
- Menyediakan status dibaca dan belum dibaca.
- Menghindari notifikasi berulang untuk kejadian sama.

#### 7. Pengelolaan Biaya

- Mencatat estimasi dan biaya aktual per shipment.
- Mendukung kategori biaya:
  - Freight
  - Insurance
  - Bea masuk
  - Pajak
  - Customs broker
  - Port atau terminal handling
  - Storage
  - Demurrage
  - Detention
  - Inland transport
  - Biaya administrasi
  - Biaya lain
- Menyimpan vendor, mata uang, kurs, nilai sebelum pajak, pajak, dan total.
- Menghubungkan biaya ke PO, shipment, kontainer, atau proses kepabeanan.
- Membandingkan estimasi dengan aktual.
- Menandai biaya yang belum memiliki dokumen pendukung.
- Menampilkan total landed cost dasar tanpa alokasi akuntansi kompleks.

#### 8. Customs Clearance

- Membuat catatan clearance untuk shipment impor atau ekspor.
- Menyimpan nomor deklarasi, kantor pabean, customs broker, jalur pemeriksaan, dan petugas penanggung jawab.
- Mencatat tanggal pengajuan, pemeriksaan, persetujuan, pembayaran, dan release.
- Mencatat status:
  - Belum diajukan
  - Dokumen disiapkan
  - Diajukan
  - Dalam pemeriksaan
  - Menunggu pembayaran
  - Tertahan
  - Disetujui
  - Released
  - Ditolak atau perlu perbaikan
- Mengunggah dokumen kepabeanan dan bukti pembayaran.
- Mencatat alasan penahanan, permintaan dokumen tambahan, dan tindak lanjut.
- Menyimpan nilai pabean, bea, pajak, denda, dan biaya terkait.
- Menampilkan durasi proses clearance.

#### 9. Penerimaan Gudang

- Membuat penerimaan berdasarkan shipment dan item PO.
- Mencatat tanggal serta waktu kedatangan.
- Mencatat gudang, area penerimaan, kendaraan, dan petugas.
- Mencatat kuantitas diharapkan dan kuantitas diterima.
- Mendukung penerimaan penuh atau parsial.
- Mencatat kelebihan, kekurangan, kerusakan, atau barang tidak sesuai.
- Mengunggah foto dan bukti penerimaan.
- Mencatat nomor Goods Receipt atau referensi sistem gudang.
- Menentukan tindak lanjut untuk selisih dan kerusakan.
- Menutup penerimaan setelah verifikasi selesai.

#### 10. Histori dan Jejak Audit

- Menyimpan histori perubahan data penting.
- Mencatat pengguna, waktu, nilai sebelum, nilai sesudah, dan alasan perubahan.
- Mencakup perubahan pada PO, shipment, milestone, ETA, dokumen, biaya, customs clearance, dan penerimaan.
- Menampilkan kronologi aktivitas per shipment.
- Mencegah pengguna biasa mengubah atau menghapus jejak audit.
- Menyimpan komentar dan aktivitas sistem dalam timeline terpadu.

#### 11. Pencarian dan Filter

- Mencari berdasarkan:
  - Nomor PO
  - Nomor shipment
  - Nomor kontainer
  - Bill of Lading
  - Air Waybill
  - Invoice
  - Pemasok
  - Carrier
  - Forwarder
  - Kode atau nama barang
- Memfilter berdasarkan:
  - Impor atau ekspor
  - Status
  - Milestone
  - Moda transportasi
  - Negara asal atau tujuan
  - Pelabuhan atau bandara
  - Pemasok
  - Penanggung jawab
  - Rentang ETD atau ETA
  - Keterlambatan
  - Status dokumen
  - Status customs clearance
  - Status penerimaan
- Mengurutkan hasil berdasarkan tanggal, ETA, status, atau tingkat keterlambatan.
- Menyimpan filter pribadi yang sering digunakan.
- Mengekspor hasil terfilter ke CSV atau spreadsheet.

#### 12. Dasbor dan Laporan

- Menampilkan ringkasan:
  - PO terbuka
  - Shipment aktif
  - Shipment terlambat
  - Shipment mendekati ETA
  - Dokumen belum lengkap
  - Clearance tertahan
  - Barang menunggu penerimaan
  - Selisih biaya estimasi dan aktual
- Menyediakan laporan:
  - Status shipment
  - Ketepatan waktu pengiriman
  - Lead time per rute, pemasok, dan moda
  - Durasi customs clearance
  - Kelengkapan dokumen
  - Biaya per shipment dan kategori
  - Penerimaan serta selisih kuantitas
  - Shipment terlambat beserta penyebab
- Mendukung filter periode dan dimensi operasional.
- Mendukung ekspor CSV atau spreadsheet.
- Menggunakan data operasional terkini sesuai hak akses pengguna.

### Kemampuan Pendukung MVP

- Autentikasi pengguna.
- Otorisasi berbasis peran.
- Pengelolaan organisasi, pengguna, dan penanggung jawab.
- Zona waktu dan mata uang pada data terkait.
- Validasi data wajib dan format nomor referensi.
- Lampiran dengan batas jenis serta ukuran file.
- Arsip data tanpa penghapusan permanen oleh pengguna biasa.
- Tampilan responsif untuk desktop dan tablet.
- API dasar untuk impor atau ekspor data terkontrol.

### Batas Proses MVP

- ETA eksternal belum diperbarui otomatis; pengguna memperbarui ETA berdasarkan informasi carrier atau forwarder.
- Status customs clearance dicatat pengguna; sistem belum mengajukan deklarasi langsung ke otoritas pabean.
- Penerimaan gudang mencatat hasil operasional; sistem bukan Warehouse Management System.
- Biaya mendukung pencatatan dan perbandingan; sistem bukan buku besar akuntansi.
- Dokumen disimpan dan dilacak; sistem tidak menggantikan tanda tangan digital tersertifikasi.
- Pelacakan berfokus pada tingkat PO, shipment, kontainer, dan penerimaan; pelacakan unit barang individual tidak wajib.

### Fitur di Luar Cakupan MVP

- Integrasi real-time dengan carrier, pelabuhan, bandara, terminal, AIS, GPS, atau penyedia tracking eksternal.
- Pengajuan deklarasi kepabeanan langsung ke sistem pemerintah.
- Perhitungan otomatis klasifikasi HS, bea masuk, pajak, atau aturan perdagangan.
- Optimasi rute, pemilihan carrier, dan tender freight.
- Prediksi ETA berbasis machine learning.
- Otomasi OCR dan ekstraksi data dokumen.
- Rekonsiliasi invoice dan pembayaran vendor otomatis.
- Modul akuntansi, general ledger, account payable, dan perpajakan lengkap.
- Warehouse Management System, termasuk putaway, picking, packing, bin management, dan stock counting.
- Transport Management System untuk dispatch kendaraan dan optimasi muatan.
- Manajemen kontrak pemasok atau carrier.
- Portal pemasok dan marketplace logistik penuh.
- Electronic Data Interchange selain impor atau ekspor data dasar.
- Tanda tangan digital tersertifikasi.
- Aplikasi seluler native dan pelacakan lokasi perangkat.
- Pelacakan serial number, batch, lot, atau unit barang secara menyeluruh.
- Klaim asuransi dan manajemen sengketa lengkap.
- Perencanaan permintaan, replenishment, dan inventory forecasting.
- Dukungan multi-entitas legal dan konsolidasi keuangan kompleks.
- Analitik lanjutan, data warehouse, dan laporan regulasi khusus negara.
- Penghapusan otomatis data berdasarkan kebijakan retensi lintas yurisdiksi.

### Kriteria Selesai Cakupan MVP

MVP dianggap memenuhi ruang lingkup saat pengguna dapat:

1. Membuat PO dan item barang.
2. Menghubungkan item PO ke shipment.
3. Mencatat dokumen, milestone, status, ETD, dan ETA.
4. Memantau keterlambatan serta menerima notifikasi.
5. Mencatat proses customs clearance dan biaya terkait.
6. Mencatat penerimaan gudang, termasuk selisih dan kerusakan.
7. Menelusuri histori perubahan.
8. Mencari, memfilter, dan mengekspor data.
9. Melihat dasbor serta laporan operasional.
10. Menutup shipment dengan jejak audit lengkap.

## Alur Bisnis End-to-End

Sistem melacak barang sejak Purchase Order (PO) dibuat sampai shipment ditutup. Setiap tahap mencatat status, waktu rencana, waktu aktual, lokasi, dokumen, penanggung jawab, dan pengecualian.

### Entitas Utama

| Entitas             | Fungsi                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------- |
| Purchase Order      | Dasar pembelian atau pengiriman barang                                                    |
| Shipment            | Unit pelacakan perjalanan barang                                                          |
| Shipment Leg        | Segmen perjalanan, termasuk pickup, transit, dan delivery                                 |
| Booking             | Pemesanan kapasitas kepada carrier atau freight forwarder                                 |
| Container/Package   | Unit fisik pengiriman                                                                     |
| Customs Declaration | Data deklarasi kepabeanan                                                                 |
| Document            | Invoice, packing list, bill of lading, airway bill, izin, sertifikat, dan bukti pendukung |
| Inspection          | Hasil pemeriksaan fisik, kuantitas, kualitas, atau kepabeanan                             |
| Goods Receipt       | Bukti penerimaan barang di gudang                                                         |
| Milestone           | Peristiwa rencana atau aktual selama shipment                                             |
| Exception           | Keterlambatan, selisih, kerusakan, kehilangan, penahanan, atau masalah dokumen            |

### Status Utama

```text
Draft
PO Confirmed
Booking Requested
Booking Confirmed
Pickup Scheduled
Picked Up
Departed
In Transit
Arrived
Customs In Progress
Customs Cleared
Out for Delivery
Delivered
Inspection In Progress
Goods Received
Shipment Closed
Cancelled
On Hold
Exception
```

Status rinci dapat berbeda menurut moda transportasi dan negara. Status bisnis tetap memakai kamus status utama agar laporan konsisten.

### Aturan Umum Perubahan Status

1. Perubahan status berasal dari input pengguna, integrasi carrier, integrasi kepabeanan, pemindaian gudang, atau unggahan dokumen.
2. Setiap perubahan menyimpan `event_time`, `recorded_at`, sumber data, pelaku, lokasi, dan catatan.
3. Data aktual tidak menimpa data rencana. Sistem menyimpan keduanya untuk analisis deviasi.
4. Milestone wajib mengikuti urutan bisnis. Koreksi mundur hanya boleh dilakukan pengguna berwenang dan harus tercatat dalam audit trail.
5. Shipment dapat berstatus `On Hold` atau `Exception` tanpa menghapus status proses terakhir.
6. Penutupan shipment memerlukan penyelesaian semua tindakan terbuka, dokumen wajib, dan rekonsiliasi kuantitas.
7. Satu PO dapat memiliki beberapa shipment. Satu shipment dapat menggabungkan beberapa PO jika kebijakan operasional mengizinkan.

---

### Alur Impor

#### 1. PO Dibuat dan Dikonfirmasi

Tim procurement membuat PO untuk pemasok luar negeri.

Data minimum:

- Nomor dan tanggal PO
- Pemasok, pembeli, dan consignee
- Negara asal dan tujuan
- Incoterms dan titik penyerahan
- Mata uang dan nilai barang
- HS Code awal
- Deskripsi, kuantitas, berat, volume, dan kemasan
- Tanggal barang siap
- Target tanggal tiba
- Gudang tujuan
- Persyaratan izin dan sertifikat

Sistem memvalidasi data wajib, duplikasi nomor PO, serta kelengkapan HS Code dan izin. PO berpindah dari `Draft` ke `PO Confirmed` setelah persetujuan.

Jika PO dikirim sebagian, sistem membuat beberapa shipment tanpa mengubah total kuantitas PO.

#### 2. Booking Pengiriman

Importir, pemasok, atau freight forwarder membuat permintaan booking berdasarkan Incoterms.

Booking mencakup:

- Moda laut, udara, darat, atau multimoda
- Carrier dan freight forwarder
- Pelabuhan atau bandara asal
- Pelabuhan atau bandara tujuan
- Jadwal keberangkatan dan kedatangan
- Jenis layanan
- Jenis dan jumlah container
- Berat dan volume
- Batas waktu penyerahan kargo dan dokumen
- Nomor booking carrier

Status berubah:

```text
PO Confirmed → Booking Requested → Booking Confirmed
```

Perubahan jadwal menyimpan versi lama dan baru. Sistem menghitung deviasi terhadap target PO.

#### 3. Persiapan Dokumen dan Pickup

Pemasok menyiapkan barang dan dokumen:

- Commercial invoice
- Packing list
- Bill of lading atau airway bill draft
- Certificate of origin
- Izin impor
- Sertifikat produk
- Dokumen asuransi
- Dokumen lain sesuai HS Code dan negara tujuan

Freight forwarder menjadwalkan pickup. Sistem mencatat kendaraan, pengemudi, lokasi pickup, jadwal, dan referensi serah terima.

Status berubah:

```text
Booking Confirmed → Pickup Scheduled → Picked Up
```

Saat pickup, sistem mencatat:

- Waktu aktual pickup
- Jumlah kemasan
- Berat aktual
- Nomor seal
- Kondisi kemasan
- Foto dan bukti serah terima

Selisih kuantitas, berat, seal, atau kondisi membuat exception.

#### 4. Keberangkatan dari Negara Asal

Barang masuk terminal atau fasilitas carrier. Carrier mengonfirmasi keberangkatan aktual.

Data utama:

- Nomor voyage atau flight
- Nama vessel atau nomor penerbangan
- Port of loading
- Estimated Time of Departure (ETD)
- Actual Time of Departure (ATD)
- Nomor master dan house bill of lading atau airway bill
- Container dan seal
- Manifest reference

Status berubah:

```text
Picked Up → Departed
```

Keterlambatan keberangkatan dihitung dari selisih ATD dan ETD. Sistem memberi notifikasi jika melewati ambang layanan.

#### 5. Transit dan Transshipment

Untuk perjalanan dengan transit, setiap shipment leg dilacak terpisah.

Milestone dapat mencakup:

- Tiba di lokasi transit
- Bongkar dari sarana angkut
- Menunggu koneksi
- Muat ke sarana angkut berikutnya
- Berangkat dari lokasi transit
- Perubahan vessel atau flight

Status shipment tetap `In Transit`. Sistem memperbarui Estimated Time of Arrival (ETA) tujuan berdasarkan data carrier.

Missed connection, rollover, perubahan rute, atau dwell time berlebih membuat exception.

#### 6. Kedatangan di Negara Tujuan

Carrier mengonfirmasi kedatangan di pelabuhan atau bandara tujuan.

Status berubah:

```text
In Transit → Arrived
```

Sistem mencatat:

- ETA dan Actual Time of Arrival (ATA)
- Lokasi terminal
- Waktu bongkar
- Status manifest
- Availability date
- Free time
- Batas demurrage, detention, atau storage
- Delivery order
- Nomor penumpukan atau lokasi container

Notifikasi dikirim kepada importir, customs broker, dan tim transportasi lokal.

#### 7. Customs Clearance Impor

Customs broker menyiapkan deklarasi impor memakai data PO, invoice, packing list, manifest, dan dokumen izin.

Tahap umum:

1. Pemeriksaan kelengkapan dokumen.
2. Pengajuan deklarasi impor.
3. Validasi HS Code, nilai pabean, negara asal, dan fasilitas tarif.
4. Penetapan bea masuk, pajak, dan pungutan lain.
5. Pembayaran kewajiban.
6. Penetapan jalur pemeriksaan.
7. Pemeriksaan dokumen atau fisik jika diwajibkan.
8. Penerbitan persetujuan pengeluaran barang.

Status berubah:

```text
Arrived → Customs In Progress → Customs Cleared
```

Sistem mencatat:

- Nomor dan tanggal deklarasi
- Customs broker
- HS Code deklarasi
- Nilai pabean
- Bea dan pajak
- Jalur pemeriksaan
- Permintaan dokumen tambahan
- Hasil pemeriksaan
- Nomor persetujuan pengeluaran
- Waktu clearance

Status `On Hold` digunakan untuk izin belum tersedia, nilai diperselisihkan, barang ditahan, atau dokumen tidak cocok. Semua koreksi deklarasi harus memiliki alasan dan riwayat.

#### 8. Delivery ke Gudang

Setelah customs clearance dan release terminal, tim transportasi membuat delivery order.

Data delivery:

- Transporter
- Kendaraan dan pengemudi
- Jadwal keluar terminal
- Jadwal tiba gudang
- Nomor container dan seal
- Alamat gudang
- Referensi delivery order
- Bukti gate-out

Status berubah:

```text
Customs Cleared → Out for Delivery → Delivered
```

Sistem memantau free time dan biaya potensial. Keterlambatan pengambilan dapat memicu peringatan demurrage, detention, atau storage.

#### 9. Pemeriksaan Penerimaan

Gudang memeriksa barang sebelum membuat goods receipt.

Pemeriksaan mencakup:

- Kecocokan nomor PO dan shipment
- Nomor container dan seal
- Jumlah kemasan
- Kuantitas barang
- Kondisi kemasan dan produk
- Nomor batch, lot, atau serial
- Tanggal kedaluwarsa jika relevan
- Suhu jika memakai cold chain
- Kerusakan, kehilangan, atau kontaminasi

Status berubah:

```text
Delivered → Inspection In Progress
```

Selisih dicatat sebagai:

- Short shipment
- Over shipment
- Wrong item
- Damaged goods
- Missing package
- Seal mismatch
- Quality rejection

Barang bermasalah dapat dipindahkan ke area karantina tanpa menghambat penerimaan barang yang sesuai, jika kebijakan gudang mengizinkan.

#### 10. Goods Receipt

Gudang membuat goods receipt berdasarkan kuantitas yang diterima dan disetujui.

Status berubah:

```text
Inspection In Progress → Goods Received
```

Sistem mencatat:

- Nomor goods receipt
- Waktu penerimaan
- Gudang dan lokasi penyimpanan
- Kuantitas diterima
- Kuantitas ditolak
- Kuantitas kurang atau lebih
- Batch, lot, atau serial
- Pemeriksa dan penerima
- Bukti foto dan dokumen

Goods receipt dikirim ke ERP atau sistem inventori. Penerimaan parsial tetap menyisakan kuantitas terbuka pada PO.

#### 11. Penutupan Shipment Impor

Shipment dapat ditutup setelah:

- Seluruh shipment leg selesai
- Customs clearance selesai
- Barang diterima atau selisih disetujui
- Goods receipt tercatat
- Klaim kerusakan atau kehilangan memiliki tindak lanjut
- Dokumen final lengkap
- Biaya utama direkonsiliasi
- Container kosong dikembalikan jika relevan
- Tidak ada tindakan terbuka

Status berubah:

```text
Goods Received → Shipment Closed
```

Penutupan tidak menghapus exception. Exception tetap tersimpan untuk audit, klaim, dan evaluasi vendor.

---

### Alur Ekspor

#### 1. PO atau Sales Order Dibuat dan Dikonfirmasi

Alur ekspor dimulai dari PO pembeli atau sales order internal. Eksportir mengonfirmasi kemampuan pasok dan tanggal barang siap.

Data minimum:

- Nomor PO pembeli dan sales order
- Eksportir, pembeli, dan consignee
- Negara asal dan tujuan
- Incoterms
- Deskripsi dan HS Code
- Kuantitas, berat, volume, dan kemasan
- Nilai dan mata uang
- Tanggal barang siap
- Target keberangkatan dan kedatangan
- Izin serta sertifikat ekspor

Status awal:

```text
Draft → PO Confirmed
```

#### 2. Booking Pengiriman

Eksportir atau freight forwarder meminta kapasitas kepada carrier.

Booking mencakup:

- Moda dan layanan
- Port of loading dan port of discharge
- Jadwal stuffing atau cargo handover
- Cut-off dokumen, container, dan Verified Gross Mass (VGM)
- ETD dan ETA
- Jenis container
- Nomor booking

Status berubah:

```text
PO Confirmed → Booking Requested → Booking Confirmed
```

Sistem memeriksa apakah tanggal barang siap memenuhi cut-off carrier.

#### 3. Persiapan Barang dan Dokumen Ekspor

Eksportir menyiapkan:

- Commercial invoice
- Packing list
- Certificate of origin
- Izin ekspor
- Sertifikat kesehatan, fumigasi, inspeksi, atau produk
- Instruksi bill of lading atau airway bill
- VGM untuk pengiriman laut
- Dokumen kepabeanan ekspor

Barang dikemas, diberi label, dan disiapkan untuk pickup atau stuffing.

#### 4. Pickup atau Stuffing

Freight forwarder mengambil barang atau container dikirim ke lokasi eksportir untuk stuffing.

Sistem mencatat:

- Jadwal dan waktu aktual
- Nomor kendaraan
- Nomor container dan seal
- Jumlah kemasan
- Berat aktual
- Hasil pemeriksaan container
- Foto stuffing
- Bukti serah terima

Status berubah:

```text
Booking Confirmed → Pickup Scheduled → Picked Up
```

Seal mismatch, kerusakan container, atau kuantitas tidak sesuai membuat exception.

#### 5. Customs Clearance Ekspor

Eksportir atau customs broker mengajukan deklarasi ekspor sebelum keberangkatan.

Tahap umum:

1. Validasi HS Code dan izin ekspor.
2. Pengajuan deklarasi.
3. Pemeriksaan dokumen.
4. Pemeriksaan fisik jika dipilih.
5. Perbaikan data jika diminta.
6. Penerbitan persetujuan ekspor.

Status proses menggunakan:

```text
Picked Up → Customs In Progress → Customs Cleared
```

Sistem mencatat nomor deklarasi, hasil pemeriksaan, persetujuan ekspor, dan waktu clearance. Barang tidak boleh dimuat jika persetujuan wajib belum terbit.

#### 6. Penyerahan ke Terminal dan Keberangkatan

Barang atau container masuk terminal sebelum cut-off. Sistem mencatat gate-in, penerimaan terminal, dan status muat.

Carrier mengonfirmasi barang telah dimuat dan sarana angkut telah berangkat.

Status berubah:

```text
Customs Cleared → Departed
```

Data utama:

- Gate-in aktual
- Load confirmation
- Vessel atau flight
- Voyage atau flight number
- ATD
- Bill of lading atau airway bill final
- Manifest reference

Kegagalan memenuhi cut-off, rollover, atau barang tidak termuat membuat exception dan pembaruan jadwal.

#### 7. Transit

Setiap titik transit dilacak sebagai shipment leg.

Status:

```text
Departed → In Transit
```

Sistem mencatat kedatangan, keberangkatan, transshipment, perubahan sarana angkut, dan ETA terbaru. Eksportir dan pembeli menerima notifikasi perubahan jadwal material.

#### 8. Kedatangan di Negara Tujuan

Carrier mengonfirmasi ATA dan ketersediaan barang.

Status berubah:

```text
In Transit → Arrived
```

Untuk shipment dengan tanggung jawab eksportir sampai tujuan, sistem terus memantau customs clearance impor dan delivery. Untuk Incoterms yang mengalihkan tanggung jawab lebih awal, sistem tetap dapat menerima milestone dari pembeli atau carrier tanpa mengubah titik perpindahan risiko.

#### 9. Customs Clearance Impor di Negara Tujuan

Importir tujuan atau agennya menjalankan customs clearance.

Sistem ekspor mencatat data yang tersedia:

- Status deklarasi
- Permintaan dokumen tambahan
- Pemeriksaan
- Release kepabeanan
- Waktu clearance
- Hold atau penolakan

Status berubah:

```text
Arrived → Customs In Progress → Customs Cleared
```

Eksportir menindaklanjuti jika otoritas tujuan meminta koreksi invoice, certificate of origin, spesifikasi produk, atau dokumen lain.

#### 10. Delivery dan Penerimaan Pembeli

Setelah release, transporter mengirim barang ke lokasi consignee.

Status berubah:

```text
Customs Cleared → Out for Delivery → Delivered
```

Bukti delivery mencakup:

- Waktu tiba
- Nama penerima
- Tanda tangan atau bukti elektronik
- Kuantitas diterima
- Kondisi barang
- Foto
- Catatan penolakan atau selisih

Jika pembeli mengirim hasil pemeriksaan, status dapat dilanjutkan:

```text
Delivered → Inspection In Progress → Goods Received
```

Untuk integrasi tanpa data gudang pembeli, `Delivered` dapat menjadi milestone operasional terakhir. Konfirmasi penerimaan tetap diperlukan sebelum penutupan.

#### 11. Penutupan Shipment Ekspor

Shipment ekspor ditutup setelah:

- Bukti keberangkatan tersedia
- Dokumen transportasi final diterbitkan
- Bukti ekspor dan dokumen kepabeanan lengkap
- Delivery atau penerimaan pembeli terkonfirmasi
- Selisih dan klaim memiliki tindak lanjut
- Kewajiban dokumen pembayaran terpenuhi
- Biaya pengiriman direkonsiliasi
- Tidak ada tindakan terbuka

Status berubah:

```text
Delivered atau Goods Received → Shipment Closed
```

### Perbedaan Utama Alur Impor dan Ekspor

| Aspek                    | Impor                                                 | Ekspor                                               |
| ------------------------ | ----------------------------------------------------- | ---------------------------------------------------- |
| Pemicu                   | PO pembelian dari pemasok luar negeri                 | PO pembeli atau sales order                          |
| Fokus awal               | Kesiapan pemasok dan izin impor                       | Kesiapan barang, cut-off, dan izin ekspor            |
| Customs utama            | Clearance impor sebelum barang keluar terminal tujuan | Clearance ekspor sebelum barang dimuat               |
| Penanggung jawab dokumen | Importir dan customs broker, dibantu pemasok          | Eksportir dan customs broker                         |
| Penerimaan akhir         | Goods receipt di gudang internal                      | Proof of delivery atau konfirmasi penerimaan pembeli |
| Risiko biaya waktu       | Demurrage, detention, storage, keterlambatan gudang   | Missed cut-off, rollover, storage origin             |
| Akhir operasional        | Barang masuk inventori                                | Barang diterima pembeli dan bukti ekspor lengkap     |
| Visibilitas lanjutan     | Wajib sampai gudang internal                          | Bergantung Incoterms dan data dari pihak tujuan      |

### Penanganan Pengecualian

Pengecualian tidak mengganti milestone terakhir. Sistem mencatat exception paralel dengan proses utama.

Kategori minimum:

- Keterlambatan pickup, keberangkatan, transit, clearance, atau delivery
- Dokumen hilang, kedaluwarsa, atau tidak cocok
- Perubahan rute, vessel, flight, atau ETA
- Penahanan kepabeanan
- Kegagalan inspeksi
- Kerusakan atau kehilangan
- Selisih kuantitas, berat, batch, lot, atau serial
- Seal mismatch
- Biaya tambahan
- Penolakan penerimaan
- Pembatalan shipment

Setiap exception memiliki:

- Kategori dan tingkat dampak
- Waktu kejadian
- Shipment dan milestone terkait
- Pemilik tindakan
- Target penyelesaian
- Akar masalah
- Tindakan korektif
- Bukti pendukung
- Status `Open`, `In Progress`, `Resolved`, atau `Accepted`
- Riwayat eskalasi

Exception kritis memblokir penutupan shipment sampai diselesaikan atau diterima oleh pengguna berwenang.

### Jejak Audit dan Bukti Proses

Sistem menyimpan jejak audit untuk:

- Pembuatan dan perubahan PO
- Perubahan booking
- Pembaruan jadwal
- Perubahan status dan milestone
- Unggah, revisi, dan persetujuan dokumen
- Deklarasi serta keputusan kepabeanan
- Hasil inspeksi
- Goods receipt
- Exception dan resolusi
- Penutupan atau pembukaan kembali shipment

Setiap catatan audit memuat pelaku, waktu, sumber, nilai sebelum, nilai sesudah, dan alasan perubahan. Shipment yang telah ditutup hanya dapat dibuka kembali oleh pengguna berwenang dengan alasan tercatat.

## Kebutuhan Fungsional

### KF-01 — Pembuatan dan Persetujuan Purchase Order

- **Aktor:** Staf Pengadaan, Manajer Pengadaan, Admin Sistem.
- **Prasyarat:**
  - Pengguna memiliki hak membuat PO.
  - Data pemasok, mata uang, barang, satuan, dan lokasi tujuan tersedia.
- **Alur utama:**
  1. Staf Pengadaan membuat PO.
  2. Pengguna mengisi pemasok, negara asal, jenis transaksi impor/ekspor, barang, jumlah, harga, Incoterm, tanggal kebutuhan, dan gudang tujuan.
  3. Sistem menghitung subtotal, pajak estimasi, biaya estimasi, dan total.
  4. Pengguna menyimpan PO sebagai `Draft`.
  5. Pengguna mengirim PO untuk persetujuan.
  6. Manajer menyetujui atau menolak PO.
  7. Sistem mengubah status menjadi `Approved` atau `Rejected`.
- **Validasi:**
  - Nomor PO unik.
  - Jumlah barang lebih dari nol.
  - Harga tidak negatif.
  - Kode mata uang, HS Code, negara asal, dan Incoterm valid.
  - Tanggal kebutuhan tidak lebih awal dari tanggal PO.
  - Penolakan wajib memiliki alasan.
  - PO yang sudah disetujui tidak dapat diubah tanpa revisi.
- **Hasil:**
  - PO tersimpan dengan versi, status, pembuat, pemberi persetujuan, dan waktu perubahan.
  - Riwayat persetujuan tercatat pada audit trail.
- **Acceptance criteria:**
  - Ketika data wajib lengkap, pengguna dapat menyimpan PO sebagai `Draft`.
  - Ketika PO dikirim, sistem menjalankan alur persetujuan sesuai nilai dan kewenangan.
  - Ketika PO disetujui, sistem mengunci versi aktif.
  - Ketika PO ditolak, status menjadi `Rejected` dan alasan terlihat oleh pembuat.

### KF-02 — Revisi dan Pembatalan Purchase Order

- **Aktor:** Staf Pengadaan, Manajer Pengadaan.
- **Prasyarat:**
  - PO tersedia.
  - Pengguna memiliki hak revisi atau pembatalan.
- **Alur utama:**
  1. Pengguna memilih PO.
  2. Pengguna membuat revisi atau meminta pembatalan.
  3. Sistem membuat versi baru tanpa menimpa versi lama.
  4. Pengguna mengubah data yang diizinkan.
  5. Sistem meminta persetujuan ulang bila perubahan melewati batas kebijakan.
  6. Manajer menyetujui atau menolak perubahan.
- **Validasi:**
  - Jumlah revisi tidak boleh lebih kecil dari jumlah yang sudah diterima.
  - Barang yang sudah dikirim tidak dapat dihapus.
  - PO dengan seluruh barang sudah masuk gudang tidak dapat dibatalkan.
  - Pembatalan wajib memiliki alasan.
  - Perubahan pemasok, nilai, mata uang, jumlah, atau Incoterm memicu persetujuan ulang.
- **Hasil:**
  - Versi baru menjadi aktif setelah disetujui.
  - Status PO dan komitmen jumlah diperbarui.
  - Versi lama tetap tersedia untuk audit.
- **Acceptance criteria:**
  - Sistem menampilkan perbandingan nilai sebelum dan sesudah revisi.
  - Sistem menolak pengurangan jumlah di bawah jumlah yang sudah diterima.
  - Pembatalan PO yang sudah memiliki pengiriman aktif memerlukan penanganan pengiriman terlebih dahulu.
  - Setiap revisi mencatat pengguna, waktu, alasan, dan perubahan field.

### KF-03 — Split PO

- **Aktor:** Staf Pengadaan, Manajer Pengadaan.
- **Prasyarat:**
  - PO berstatus `Approved`.
  - Belum seluruh jumlah diterima.
- **Alur utama:**
  1. Pengguna memilih satu atau beberapa baris PO.
  2. Pengguna menentukan jumlah yang dipindahkan.
  3. Sistem membuat PO turunan.
  4. Sistem menyimpan hubungan PO induk dan PO turunan.
  5. Sistem mengurangi jumlah terbuka pada PO induk.
  6. PO turunan mengikuti proses persetujuan sesuai kebijakan.
- **Validasi:**
  - Jumlah split lebih dari nol.
  - Jumlah split tidak melebihi jumlah terbuka.
  - Total jumlah PO induk dan seluruh PO turunan harus sama dengan jumlah sebelum split.
  - Jumlah yang sudah dikirim atau diterima tidak dapat dipindahkan.
- **Hasil:**
  - PO turunan memiliki nomor unik.
  - Hubungan dan distribusi jumlah dapat ditelusuri.
  - Nilai komitmen tidak terduplikasi.
- **Acceptance criteria:**
  - Pengguna dapat membuka PO induk dan melihat seluruh PO turunan.
  - Sistem menjaga total jumlah dan nilai setelah split.
  - Sistem menolak split terhadap jumlah yang sudah dialokasikan ke pengiriman.
  - Laporan dapat menggabungkan progres PO induk dan turunannya.

### KF-04 — Pencatatan Pengiriman dan Partial Shipment

- **Aktor:** Staf Logistik, Pemasok melalui Portal, Freight Forwarder melalui Portal/API.
- **Prasyarat:**
  - PO berstatus `Approved`.
  - Masih terdapat jumlah terbuka.
- **Alur utama:**
  1. Aktor membuat pengiriman dari satu atau beberapa baris PO.
  2. Aktor mengisi jumlah kirim, moda transportasi, carrier, nomor kontainer, nomor segel, pelabuhan asal, pelabuhan tujuan, ETD, dan ETA.
  3. Sistem mengalokasikan jumlah PO ke pengiriman.
  4. Aktor mengunggah dokumen pengiriman.
  5. Sistem menetapkan status `Planned`, lalu `Booked` atau `Departed` sesuai progres.
  6. Bila jumlah kirim lebih kecil dari jumlah terbuka, sistem menandai PO sebagai `Partially Shipped`.
- **Validasi:**
  - Jumlah kirim lebih dari nol.
  - Jumlah kumulatif seluruh pengiriman tidak melebihi jumlah PO aktif.
  - Nomor kontainer dan segel wajib untuk pengiriman berkontainer.
  - ETD tidak boleh setelah ETA pada jadwal aktif.
  - Pengiriman tidak dapat berangkat tanpa dokumen wajib sesuai moda dan negara.
- **Hasil:**
  - Pengiriman memiliki ID unik.
  - PO menampilkan jumlah dipesan, dialokasikan, dikirim, tersisa, dan diterima.
  - Setiap shipment dapat dilacak terpisah.
- **Acceptance criteria:**
  - Satu baris PO dapat dialokasikan ke beberapa shipment.
  - Satu shipment dapat memuat beberapa baris PO.
  - Sistem menghitung sisa jumlah secara otomatis.
  - Sistem menolak over-shipment kecuali pengguna berwenang memberikan toleransi dan alasan.
  - PO menjadi `Fully Shipped` setelah seluruh jumlah dialokasikan dan berangkat.

### KF-05 — Konsolidasi Pengiriman

- **Aktor:** Staf Logistik, Freight Forwarder.
- **Prasyarat:**
  - Terdapat beberapa PO atau shipment dengan rute dan jadwal kompatibel.
- **Alur utama:**
  1. Pengguna memilih beberapa alokasi PO.
  2. Pengguna membuat satu shipment konsolidasi.
  3. Sistem menghubungkan setiap alokasi dengan shipment.
  4. Pengguna menentukan pembagian berat, volume, dan biaya.
  5. Sistem menghitung total muatan.
- **Validasi:**
  - Kapasitas berat dan volume tidak boleh terlampaui.
  - Moda, rute, dan persyaratan barang harus kompatibel.
  - Barang berbahaya harus memenuhi aturan segregasi.
  - Setiap alokasi hanya boleh memiliki satu shipment aktif.
- **Hasil:**
  - Shipment konsolidasi dapat ditelusuri ke seluruh PO terkait.
  - Biaya dapat dialokasikan per PO atau baris barang.
- **Acceptance criteria:**
  - Sistem menampilkan total berat, volume, dan utilisasi kapasitas.
  - Pembatalan satu alokasi tidak menghapus alokasi lain.
  - Perubahan jadwal shipment memperbarui seluruh PO terkait.
  - Distribusi biaya memiliki total sama dengan biaya shipment.

### KF-06 — Pengelolaan Dokumen Perdagangan dan Pengiriman

- **Aktor:** Staf Pengadaan, Staf Logistik, Pemasok, Freight Forwarder, Staf Kepabeanan.
- **Prasyarat:**
  - PO atau shipment tersedia.
- **Alur utama:**
  1. Pengguna memilih jenis dokumen.
  2. Pengguna mengunggah Commercial Invoice, Packing List, Bill of Lading/Air Waybill, Certificate of Origin, polis asuransi, izin, atau dokumen lain.
  3. Sistem menyimpan metadata dan versi dokumen.
  4. Pengguna memverifikasi dokumen.
  5. Sistem menandai dokumen `Valid`, `Rejected`, atau `Expired`.
- **Validasi:**
  - Format, ukuran, dan tipe file mengikuti kebijakan.
  - Nomor dokumen wajib unik sesuai jenis dan penerbit.
  - Tanggal kedaluwarsa wajib untuk dokumen berjangka.
  - Dokumen wajib harus tersedia sebelum tahapan terkait dilanjutkan.
  - File wajib dipindai terhadap malware.
- **Hasil:**
  - Dokumen terhubung ke PO, shipment, barang, atau deklarasi kepabeanan.
  - Versi lama tetap tersedia.
- **Acceptance criteria:**
  - Sistem menampilkan daftar dokumen wajib dan status kelengkapannya.
  - Penggantian dokumen membuat versi baru, bukan menimpa file lama.
  - Dokumen kedaluwarsa menghasilkan peringatan.
  - Unduhan dan perubahan dokumen tercatat pada audit trail.

### KF-07 — Pembaruan Status Perjalanan

- **Aktor:** Staf Logistik, Freight Forwarder, Integrasi Carrier.
- **Prasyarat:**
  - Shipment tersedia.
  - Identitas carrier atau nomor pelacakan tersedia.
- **Alur utama:**
  1. Sistem atau pengguna menerima event perjalanan.
  2. Sistem mencatat lokasi, waktu event, sumber, dan status.
  3. Sistem memperbarui status shipment.
  4. Sistem menyusun urutan milestone.
  5. Sistem memperbarui progres PO terkait.
- **Validasi:**
  - Event wajib memiliki timestamp dan sumber.
  - Event duplikat tidak boleh membuat milestone ganda.
  - Event yang datang terlambat disimpan menurut waktu kejadian.
  - Status tidak boleh mundur tanpa koreksi beralasan.
- **Hasil:**
  - Timeline perjalanan tersedia.
  - Status terakhir dan sumber data terlihat.
- **Acceptance criteria:**
  - Event API dan input manual memakai model status sama.
  - Sistem mengabaikan duplikat berdasarkan ID event atau kombinasi identitas yang ditetapkan.
  - Koreksi manual mencatat nilai lama, nilai baru, alasan, dan pengguna.
  - Timeline tetap urut berdasarkan waktu kejadian.

### KF-08 — Perubahan ETA

- **Aktor:** Staf Logistik, Freight Forwarder, Integrasi Carrier.
- **Prasyarat:**
  - Shipment aktif.
  - ETA sebelumnya tersedia.
- **Alur utama:**
  1. Sistem menerima ETA baru.
  2. Sistem membandingkan ETA baru dengan ETA aktif.
  3. Sistem menyimpan ETA baru sebagai versi aktif.
  4. Sistem mempertahankan riwayat ETA.
  5. Sistem menghitung dampak terhadap tanggal kebutuhan, kepabeanan, dan penerimaan gudang.
  6. Sistem mengirim notifikasi kepada pihak terkait.
- **Validasi:**
  - ETA wajib memiliki zona waktu.
  - ETA baru harus berasal dari sumber teridentifikasi.
  - Perubahan manual wajib memiliki alasan.
  - ETA tidak boleh lebih awal dari milestone keberangkatan aktual.
- **Hasil:**
  - ETA terbaru tampil pada shipment dan PO.
  - Riwayat perubahan dan selisih waktu tersedia.
- **Acceptance criteria:**
  - Sistem menyimpan ETA lama, ETA baru, sumber, dan waktu pembaruan.
  - Perubahan melewati ambang konfigurasi menghasilkan notifikasi.
  - Dashboard memakai ETA aktif terbaru.
  - Perubahan ETA pada shipment konsolidasi memperbarui seluruh PO terkait.

### KF-09 — Deteksi dan Penanganan Keterlambatan

- **Aktor:** Sistem, Staf Logistik, Manajer Operasional.
- **Prasyarat:**
  - Shipment memiliki milestone rencana atau tanggal kebutuhan.
- **Alur utama:**
  1. Sistem membandingkan waktu aktual atau estimasi dengan jadwal rencana.
  2. Sistem menandai shipment `At Risk` sebelum melewati jadwal.
  3. Sistem menandai shipment `Delayed` setelah melewati jadwal.
  4. Sistem menghitung durasi keterlambatan.
  5. Staf Logistik mengisi penyebab, dampak, dan rencana mitigasi.
  6. Sistem mengirim eskalasi berdasarkan tingkat keterlambatan.
- **Validasi:**
  - Ambang keterlambatan mengikuti moda, rute, atau kebijakan.
  - Status `Resolved` wajib memiliki tindakan dan hasil.
  - Kategori penyebab harus berasal dari daftar referensi.
- **Hasil:**
  - Keterlambatan terlihat pada dashboard dan laporan.
  - Riwayat mitigasi dan eskalasi tercatat.
- **Acceptance criteria:**
  - Shipment otomatis menjadi `Delayed` ketika melewati milestone tanpa event penyelesaian.
  - Sistem menghitung keterlambatan dalam jam atau hari kalender sesuai kebijakan.
  - Notifikasi tidak dikirim berulang untuk kondisi sama tanpa perubahan tingkat.
  - Pengguna dapat memfilter keterlambatan berdasarkan pemasok, carrier, rute, dan penyebab.

### KF-10 — Proses Kepabeanan

- **Aktor:** Staf Kepabeanan, Customs Broker, Staf Keuangan.
- **Prasyarat:**
  - Shipment dan dokumen dasar tersedia.
  - Data barang memiliki HS Code, negara asal, nilai, jumlah, dan berat.
- **Alur utama:**
  1. Staf Kepabeanan membuat deklarasi.
  2. Sistem mengambil data barang dan shipment.
  3. Pengguna melengkapi nomor deklarasi, kantor pabean, jalur, nilai pabean, bea, pajak, dan izin.
  4. Pengguna mengirim atau mencatat pengajuan.
  5. Sistem mencatat respons kepabeanan.
  6. Pengguna menangani pemeriksaan, permintaan dokumen, pembayaran, atau koreksi.
  7. Sistem mencatat persetujuan pelepasan barang.
- **Validasi:**
  - HS Code harus aktif pada tanggal deklarasi.
  - Nilai, mata uang, kurs, jumlah, berat, dan negara asal wajib tersedia.
  - Nomor deklarasi unik.
  - Pelepasan tidak dapat dicatat sebelum kewajiban wajib selesai.
  - Koreksi deklarasi wajib memiliki alasan dan referensi.
- **Hasil:**
  - Status kepabeanan tercatat: `Draft`, `Submitted`, `Under Review`, `Inspection`, `Payment Required`, `Released`, atau `Rejected`.
  - Biaya aktual terhubung ke shipment dan PO.
- **Acceptance criteria:**
  - Sistem menampilkan dokumen dan data yang belum lengkap sebelum pengajuan.
  - Satu shipment dapat memiliki lebih dari satu deklarasi bila diwajibkan.
  - Perubahan status mencatat waktu, aktor, dan referensi.
  - Barang tidak dapat dijadwalkan masuk gudang sebelum `Released`, kecuali alur berikat yang diizinkan.

### KF-11 — Penjadwalan Penerimaan Gudang

- **Aktor:** Staf Logistik, Petugas Gudang.
- **Prasyarat:**
  - Shipment memiliki tujuan gudang.
  - Barang telah atau diperkirakan segera mendapat pelepasan.
- **Alur utama:**
  1. Staf Logistik membuat permintaan jadwal penerimaan.
  2. Sistem menampilkan kapasitas slot gudang.
  3. Petugas Gudang mengonfirmasi atau mengubah slot.
  4. Sistem menghasilkan nomor appointment.
  5. Perubahan ETA memicu evaluasi ulang slot.
- **Validasi:**
  - Slot tidak boleh melebihi kapasitas dock, tenaga kerja, atau penyimpanan.
  - Kendaraan, kontainer, dan shipment wajib teridentifikasi.
  - Barang khusus wajib memiliki area penyimpanan sesuai.
- **Hasil:**
  - Appointment terhubung ke shipment dan gudang.
  - Pihak terkait menerima jadwal terbaru.
- **Acceptance criteria:**
  - Sistem mencegah pemesanan melebihi kapasitas.
  - Perubahan ETA yang melewati slot menghasilkan peringatan penjadwalan ulang.
  - Gudang dapat melihat daftar kedatangan harian.
  - Pembatalan slot mencatat alasan.

### KF-12 — Penerimaan Fisik Barang

- **Aktor:** Petugas Gudang, Quality Control.
- **Prasyarat:**
  - Shipment tiba di gudang.
  - Shipment memiliki appointment atau izin penerimaan darurat.
  - Barang telah dilepas oleh kepabeanan atau mengikuti prosedur area berikat.
- **Alur utama:**
  1. Petugas memindai nomor shipment, kontainer, atau appointment.
  2. Sistem menampilkan barang dan jumlah yang diharapkan.
  3. Petugas mencatat jumlah diterima per barang, lot, batch, atau serial.
  4. Petugas mencatat waktu bongkar dan kondisi segel.
  5. Quality Control melakukan inspeksi bila diperlukan.
  6. Sistem membuat Goods Receipt.
- **Validasi:**
  - Barang harus terkait dengan PO dan shipment.
  - Jumlah diterima tidak boleh negatif.
  - Penerimaan melebihi jumlah kirim memerlukan otorisasi dan alasan.
  - Lot, batch, serial, tanggal produksi, atau kedaluwarsa wajib sesuai tipe barang.
  - Segel berbeda atau rusak wajib dicatat sebagai insiden.
- **Hasil:**
  - Goods Receipt tersimpan.
  - Status jumlah PO diperbarui menjadi `Partially Received` atau `Fully Received`.
  - Stok belum layak pakai ditempatkan pada status karantina.
- **Acceptance criteria:**
  - Sistem mendukung penerimaan bertahap untuk satu shipment.
  - Sistem menghitung jumlah diterima dan sisa secara otomatis.
  - Penerimaan final menutup shipment hanya setelah seluruh selisih diselesaikan.
  - Setiap Goods Receipt dapat ditelusuri ke PO, shipment, dokumen, dan pengguna.

### KF-13 — Penanganan Barang Rusak

- **Aktor:** Petugas Gudang, Quality Control, Staf Logistik, Staf Pengadaan.
- **Prasyarat:**
  - Barang telah diterima atau sedang dibongkar.
- **Alur utama:**
  1. Petugas mencatat jumlah dan jenis kerusakan.
  2. Petugas mengunggah foto atau bukti.
  3. Sistem memindahkan jumlah rusak ke karantina.
  4. Quality Control menentukan tingkat dan penyebab kerusakan.
  5. Pengguna memilih tindakan: diterima dengan syarat, perbaikan, retur, penggantian, pemusnahan, atau klaim.
  6. Sistem melacak penyelesaian kasus.
- **Validasi:**
  - Jumlah rusak tidak boleh melebihi jumlah diterima.
  - Bukti wajib untuk kasus kerusakan.
  - Pemusnahan atau retur memerlukan persetujuan sesuai kewenangan.
  - Barang rusak tidak boleh masuk stok tersedia sebelum dilepas Quality Control.
- **Hasil:**
  - Kasus kerusakan memiliki ID, status, penanggung jawab, nilai estimasi, dan tindakan.
  - Jumlah stok dan progres PO disesuaikan menurut keputusan akhir.
- **Acceptance criteria:**
  - Sistem memisahkan jumlah baik, rusak, dan karantina.
  - Bukti kerusakan dapat dilihat dari Goods Receipt.
  - PO tidak dianggap selesai bila penggantian masih diwajibkan.
  - Penyelesaian kasus mencatat keputusan, pemberi persetujuan, dan referensi klaim.

### KF-14 — Penanganan Kekurangan Jumlah

- **Aktor:** Petugas Gudang, Staf Logistik, Staf Pengadaan, Pemasok.
- **Prasyarat:**
  - Jumlah diterima lebih kecil dari jumlah pada shipment atau dokumen.
- **Alur utama:**
  1. Sistem menghitung selisih saat penerimaan.
  2. Petugas mengonfirmasi recount.
  3. Petugas mencatat jenis kekurangan dan bukti.
  4. Sistem membuat kasus shortage.
  5. Staf Pengadaan menentukan tindakan: kirim sisa, penggantian, backorder, debit note, klaim, atau penutupan toleransi.
  6. Sistem memantau jumlah yang masih menjadi kewajiban pemasok.
- **Validasi:**
  - Jumlah shortage sama dengan jumlah diharapkan dikurangi jumlah diterima setelah recount.
  - Penutupan dalam toleransi memerlukan batas kebijakan dan alasan.
  - Kekurangan tidak boleh menambah stok.
  - Pengiriman pengganti wajib merujuk kasus shortage dan PO asal.
- **Hasil:**
  - Jumlah kekurangan tetap terbuka sampai tindakan selesai.
  - Status PO mencerminkan jumlah diterima dan kewajiban tersisa.
- **Acceptance criteria:**
  - Sistem otomatis membuat selisih ketika jumlah diterima kurang.
  - Pengguna dapat membedakan shortage pemasok, kehilangan perjalanan, dan kesalahan dokumen.
  - PO tidak menjadi `Completed` selama shortage masih terbuka, kecuali disetujui untuk ditutup.
  - Pengiriman pengganti tidak menggandakan jumlah pesanan.

### KF-15 — Rekonsiliasi dan Penyelesaian PO

- **Aktor:** Staf Pengadaan, Staf Logistik, Staf Keuangan.
- **Prasyarat:**
  - Terdapat penerimaan, biaya aktual, atau kasus penyimpangan.
- **Alur utama:**
  1. Sistem membandingkan jumlah PO, shipment, deklarasi, Goods Receipt, kerusakan, dan shortage.
  2. Sistem menghitung jumlah selesai dan jumlah terbuka.
  3. Pengguna menyelesaikan kasus selisih.
  4. Sistem menutup baris PO yang telah terpenuhi.
  5. Sistem menutup PO ketika seluruh baris selesai.
- **Validasi:**
  - PO tidak dapat ditutup jika masih ada shipment aktif, deklarasi terbuka, shortage, kerusakan belum diputuskan, atau jumlah belum direkonsiliasi.
  - Penutupan dengan selisih memerlukan persetujuan dan alasan.
  - Total penerimaan bersih tidak boleh melebihi toleransi PO.
- **Hasil:**
  - PO berstatus `Completed` atau `Closed with Variance`.
  - Ringkasan lead time, biaya, dan selisih tersedia.
- **Acceptance criteria:**
  - Sistem menampilkan seluruh penghambat penutupan.
  - Penutupan normal hanya tersedia saat jumlah dan proses pendukung selesai.
  - Penutupan dengan selisih menyimpan nilai, alasan, dan pemberi persetujuan.
  - PO yang sudah ditutup tidak dapat diubah tanpa proses pembukaan ulang berwenang.

### KF-16 — Barang Masuk Stok Gudang

- **Aktor:** Petugas Gudang, Quality Control, Integrasi Warehouse Management System.
- **Prasyarat:**
  - Goods Receipt tersedia.
  - Barang lulus inspeksi atau memiliki keputusan pelepasan.
- **Alur utama:**
  1. Sistem menentukan status stok: `Available`, `Quarantine`, `Blocked`, atau `Damaged`.
  2. Petugas menetapkan lokasi penyimpanan.
  3. Sistem atau integrasi WMS membuat transaksi put-away.
  4. Petugas mengonfirmasi penempatan.
  5. Sistem menandai barang sudah masuk gudang.
- **Validasi:**
  - Lokasi harus sesuai kapasitas dan karakteristik barang.
  - Barang karantina, rusak, atau diblokir tidak boleh masuk stok tersedia.
  - Lot, batch, serial, dan kuantitas harus cocok dengan Goods Receipt.
  - Transaksi integrasi harus idempoten.
- **Hasil:**
  - Stok gudang bertambah sesuai jumlah dan status yang sah.
  - Jejak PO sampai lokasi penyimpanan tersedia.
- **Acceptance criteria:**
  - Konfirmasi put-away memperbarui lokasi dan status stok.
  - Pengiriman ulang pesan integrasi tidak membuat stok ganda.
  - Barang rusak tetap terpisah dari stok tersedia.
  - Pengguna dapat menelusuri unit, lot, atau batch ke PO dan shipment asal.

### KF-17 — Notifikasi dan Eskalasi

- **Aktor:** Sistem, Seluruh Peran Terkait.
- **Prasyarat:**
  - Aturan notifikasi dan penerima tersedia.
- **Alur utama:**
  1. Sistem mendeteksi event atau pengecualian.
  2. Sistem menentukan tingkat prioritas dan penerima.
  3. Sistem mengirim notifikasi melalui aplikasi, email, atau kanal terintegrasi.
  4. Sistem mencatat status pengiriman dan pembacaan.
  5. Sistem melakukan eskalasi bila event belum ditangani.
- **Validasi:**
  - Penerima harus memiliki hubungan dengan PO, shipment, gudang, atau proses.
  - Informasi sensitif tidak boleh dikirim ke penerima tanpa hak akses.
  - Event sama tidak boleh menghasilkan notifikasi duplikat dalam periode deduplikasi.
- **Hasil:**
  - Pengguna menerima informasi yang dapat ditindaklanjuti.
  - Riwayat notifikasi dan eskalasi tersedia.
- **Acceptance criteria:**
  - Notifikasi mencakup perubahan ETA, keterlambatan, dokumen kurang, status kepabeanan, barang rusak, shortage, dan perubahan jadwal gudang.
  - Pengguna dapat membuka objek terkait langsung dari notifikasi aplikasi.
  - Kegagalan pengiriman tercatat dan dapat dicoba ulang.
  - Eskalasi berhenti setelah kasus diselesaikan.

### KF-18 — Dashboard dan Pelaporan

- **Aktor:** Staf Pengadaan, Staf Logistik, Staf Kepabeanan, Petugas Gudang, Manajer, Auditor.
- **Prasyarat:**
  - Data operasional tersedia.
- **Alur utama:**
  1. Pengguna membuka dashboard sesuai peran.
  2. Sistem menampilkan ringkasan PO, shipment, kepabeanan, ETA, keterlambatan, penerimaan, kerusakan, dan shortage.
  3. Pengguna memfilter dan membuka detail.
  4. Pengguna mengekspor laporan sesuai hak akses.
- **Validasi:**
  - Data mengikuti cakupan organisasi dan hak akses pengguna.
  - Nilai waktu memakai zona waktu yang ditampilkan.
  - Ekspor data sensitif wajib tercatat.
- **Hasil:**
  - Kondisi operasional dan pengecualian terlihat dalam satu tampilan.
  - Laporan dapat dipakai untuk audit dan evaluasi pemasok atau carrier.
- **Acceptance criteria:**
  - Dashboard menampilkan jumlah dipesan, dikirim, diterima, rusak, kurang, dan terbuka.
  - Pengguna dapat memfilter berdasarkan rentang tanggal, pemasok, PO, shipment, negara, moda, gudang, dan status.
  - Data ringkasan dapat ditelusuri ke transaksi sumber.
  - Ekspor mempertahankan filter aktif dan waktu pembuatan laporan.

### KF-19 — Pencarian dan Pelacakan End-to-End

- **Aktor:** Seluruh Pengguna Berwenang.
- **Prasyarat:** Pengguna telah masuk dan memiliki hak akses.
- **Alur utama:**
  1. Pengguna mencari berdasarkan nomor PO, shipment, invoice, kontainer, Bill of Lading, Air Waybill, deklarasi, Goods Receipt, lot, batch, atau serial.
  2. Sistem menampilkan hasil yang diizinkan.
  3. Pengguna membuka timeline end-to-end.
  4. Sistem menampilkan hubungan antarobjek.
- **Validasi:**
  - Hasil pencarian dibatasi berdasarkan hak akses.
  - Pencarian nomor identitas memakai normalisasi yang konsisten.
  - Data yang dihapus secara logis tidak ditampilkan kecuali kepada auditor.
- **Hasil:**
  - Pengguna dapat menelusuri barang dari PO sampai lokasi gudang.
- **Acceptance criteria:**
  - Satu pencarian dapat menemukan seluruh referensi utama.
  - Timeline menampilkan status, waktu, aktor, sumber, dan dokumen terkait.
  - Partial shipment dan split PO terlihat sebagai hubungan terpisah.
  - Hasil tidak membocorkan data di luar cakupan pengguna.

### KF-20 — Hak Akses dan Audit Trail

- **Aktor:** Admin Sistem, Auditor, Seluruh Pengguna.
- **Prasyarat:** Identitas pengguna tersedia.
- **Alur utama:**
  1. Admin menetapkan peran dan cakupan organisasi.
  2. Sistem memeriksa hak akses pada setiap operasi.
  3. Sistem mencatat tindakan penting.
  4. Auditor mencari dan mengekspor audit trail.
- **Validasi:**
  - Pengguna tidak dapat menyetujui transaksi yang dibuat sendiri bila pemisahan tugas diwajibkan.
  - Audit trail tidak dapat diubah oleh pengguna operasional.
  - Akses data mengikuti perusahaan, unit, negara, gudang, dan fungsi.
  - Ekspor audit hanya tersedia bagi peran berwenang.
- **Hasil:**
  - Operasi dibatasi sesuai peran.
  - Perubahan data dapat ditelusuri.
- **Acceptance criteria:**
  - Audit trail mencatat pengguna, waktu, aksi, objek, nilai lama, nilai baru, sumber, dan alasan bila wajib.
  - Percobaan akses tanpa izin ditolak dan dicatat.
  - Penonaktifan pengguna menghentikan akses tanpa menghapus riwayat.
  - Auditor dapat menelusuri perubahan PO, shipment, ETA, dokumen, kepabeanan, penerimaan, kerusakan, shortage, dan stok.

## Status dan Milestone Tracking

### Tujuan

Status dan milestone menyediakan jejak tunggal perjalanan barang sejak Purchase Order (PO) dibuat sampai stok tersedia di gudang. Setiap perubahan wajib merekam waktu, lokasi, PIC, sumber data, bukti, dan kepatuhan SLA.

### Prinsip Utama

- Satu shipment memakai satu status aktif.
- Status mengikuti urutan baku.
- Status tidak boleh dihapus setelah tercatat.
- Koreksi dilakukan melalui entri koreksi dan audit log.
- Timestamp sumber dipertahankan; waktu pencatatan sistem disimpan terpisah.
- Semua waktu disimpan dalam UTC dan ditampilkan sesuai zona waktu pengguna.
- Status dari integrasi wajib menyimpan sistem sumber dan ID referensi eksternal.
- Status manual wajib menyimpan PIC dan bukti.
- Barang parsial memakai shipment, container, package, atau item sebagai unit tracking.
- Status terminal hanya dapat dibuka kembali melalui otorisasi.

### Model Hierarki Tracking

| Level     | Contoh             | Fungsi                                 |
| --------- | ------------------ | -------------------------------------- |
| PO        | `PO-2025-00125`    | Kontrak pembelian atau penjualan       |
| Shipment  | `SHP-2025-00482`   | Satu rangkaian pengiriman              |
| Container | `MSCU1234567`      | Unit kontainer                         |
| Package   | `PKG-000182`       | Karton, pallet, crate, atau parcel     |
| Item      | SKU dan nomor seri | Unit barang bila butuh pelacakan rinci |

Status level anak dapat berbeda. Status shipment dihitung dari status unit anak:

- `PARTIAL` bila sebagian unit mencapai milestone dan sebagian belum.
- Milestone shipment selesai bila seluruh unit wajib telah mencapainya.
- Unit yang dibatalkan, hilang, atau rusak dikeluarkan dari agregasi hanya setelah keputusan resmi tercatat.
- PO selesai bila seluruh shipment terkait sudah terminal.

### Status Baku

#### Fase Purchase Order

| Kode                  | Nama Status             | Definisi                           | Milestone | PIC Utama            | SLA Default                     |
| --------------------- | ----------------------- | ---------------------------------- | --------- | -------------------- | ------------------------------- |
| `PO_DRAFT`            | PO Draft                | PO dibuat tetapi belum disetujui   | Tidak     | Procurement          | Sesuai kebijakan persetujuan    |
| `PO_APPROVAL_PENDING` | Menunggu Persetujuan PO | PO diajukan untuk persetujuan      | Tidak     | Approver             | 1 hari kerja                    |
| `PO_APPROVED`         | PO Disetujui            | PO mendapat persetujuan final      | Ya        | Procurement          | —                               |
| `PO_SENT`             | PO Dikirim ke Pemasok   | PO resmi dikirim ke pemasok        | Ya        | Procurement          | 4 jam kerja setelah persetujuan |
| `PO_CONFIRMED`        | PO Dikonfirmasi Pemasok | Pemasok menerima dan menyetujui PO | Ya        | Supplier Coordinator | 2 hari kerja                    |
| `PO_CANCELLED`        | PO Dibatalkan           | PO dihentikan sebelum selesai      | Terminal  | Procurement Manager  | —                               |

#### Fase Persiapan Pengiriman

| Kode                        | Nama Status                | Definisi                                     | Milestone | PIC Utama        | SLA Default                      |
| --------------------------- | -------------------------- | -------------------------------------------- | --------- | ---------------- | -------------------------------- |
| `GOODS_IN_PRODUCTION`       | Barang Diproduksi          | Barang sedang dibuat atau disiapkan          | Tidak     | Supplier         | Sesuai PO                        |
| `GOODS_READY`               | Barang Siap Dikirim        | Barang tersedia dan siap diambil             | Ya        | Supplier         | Sesuai tanggal kesiapan PO       |
| `BOOKING_REQUESTED`         | Booking Diminta            | Permintaan ruang angkut diajukan             | Tidak     | Logistics        | 1 hari kerja setelah barang siap |
| `BOOKING_CONFIRMED`         | Booking Dikonfirmasi       | Carrier atau forwarder mengonfirmasi booking | Ya        | Logistics        | 2 hari kerja                     |
| `PICKUP_SCHEDULED`          | Pickup Dijadwalkan         | Jadwal pengambilan ditetapkan                | Tidak     | Forwarder        | Sebelum cutoff                   |
| `GOODS_PICKED_UP`           | Barang Diambil             | Barang diserahkan kepada transporter         | Ya        | Forwarder        | Sesuai jadwal pickup             |
| `ORIGIN_WAREHOUSE_RECEIVED` | Diterima di Gudang Asal    | Barang tiba di gudang konsolidasi asal       | Ya        | Origin Warehouse | 8 jam setelah pickup             |
| `EXPORT_CUSTOMS_PENDING`    | Menunggu Kepabeanan Ekspor | Dokumen ekspor diajukan atau diperiksa       | Tidak     | Customs Broker   | Sesuai regulasi negara asal      |
| `EXPORT_CUSTOMS_CLEARED`    | Lolos Kepabeanan Ekspor    | Otoritas asal memberi izin ekspor            | Ya        | Customs Broker   | Sesuai regulasi negara asal      |

#### Fase Pengangkutan

| Kode                       | Nama Status              | Definisi                                                       | Milestone | PIC Utama         | SLA Default               |
| -------------------------- | ------------------------ | -------------------------------------------------------------- | --------- | ----------------- | ------------------------- |
| `DEPARTURE_PENDING`        | Menunggu Keberangkatan   | Barang siap dimuat atau menunggu jadwal                        | Tidak     | Carrier           | Sebelum ETD               |
| `DEPARTED_ORIGIN`          | Berangkat dari Asal      | Sarana angkut berangkat dari lokasi asal                       | Ya        | Carrier           | Sesuai ETD                |
| `IN_TRANSIT`               | Dalam Perjalanan         | Barang bergerak menuju tujuan                                  | Tidak     | Carrier           | Sesuai lead time rute     |
| `TRANSSHIPMENT`            | Transit atau Alih Muat   | Barang berada di pelabuhan atau bandara transit                | Tidak     | Carrier           | Sesuai jadwal koneksi     |
| `ARRIVED_DESTINATION_PORT` | Tiba di Pelabuhan Tujuan | Sarana angkut tiba di pelabuhan, bandara, atau terminal tujuan | Ya        | Carrier           | Sesuai ETA                |
| `DISCHARGED`               | Barang Dibongkar         | Barang diturunkan dari sarana angkut                           | Ya        | Terminal Operator | 24 jam setelah kedatangan |

#### Fase Kepabeanan Impor

| Kode                           | Nama Status                       | Definisi                                                                  | Milestone | PIC Utama           | SLA Default                            |
| ------------------------------ | --------------------------------- | ------------------------------------------------------------------------- | --------- | ------------------- | -------------------------------------- |
| `IMPORT_DOCUMENTS_PENDING`     | Dokumen Impor Belum Lengkap       | Dokumen wajib belum lengkap atau belum tervalidasi                        | Tidak     | Import-Export Admin | Sebelum pengajuan deklarasi            |
| `IMPORT_DECLARATION_SUBMITTED` | Deklarasi Impor Diajukan          | Deklarasi dikirim ke sistem kepabeanan                                    | Ya        | Customs Broker      | 1 hari kerja setelah dokumen lengkap   |
| `CUSTOMS_REVIEW`               | Pemeriksaan Dokumen               | Deklarasi sedang diperiksa                                                | Tidak     | Customs Broker      | Sesuai jalur dan regulasi              |
| `CUSTOMS_PHYSICAL_INSPECTION`  | Pemeriksaan Fisik                 | Barang ditetapkan untuk pemeriksaan fisik                                 | Tidak     | Customs Broker      | Sesuai jadwal otoritas                 |
| `CUSTOMS_HOLD`                 | Ditahan Kepabeanan                | Barang ditahan karena dokumen, izin, nilai, klasifikasi, atau pemeriksaan | Tidak     | Customs Broker      | Sampai penyebab selesai                |
| `DUTY_TAX_PENDING`             | Menunggu Pembayaran Bea dan Pajak | Tagihan tersedia tetapi belum lunas                                       | Tidak     | Finance             | 1 hari kerja                           |
| `DUTY_TAX_PAID`                | Bea dan Pajak Dibayar             | Pembayaran terkonfirmasi                                                  | Ya        | Finance             | —                                      |
| `IMPORT_CUSTOMS_CLEARED`       | Lolos Kepabeanan Impor            | Persetujuan pengeluaran barang diterbitkan                                | Ya        | Customs Broker      | Sesuai regulasi                        |
| `PORT_RELEASED`                | Barang Dilepas Terminal           | Terminal atau carrier mengizinkan pengambilan                             | Ya        | Logistics           | 1 hari kerja setelah customs clearance |

#### Fase Pengiriman ke Gudang dan Penerimaan

| Kode                        | Nama Status                      | Definisi                                                                             | Milestone | PIC Utama                     | SLA Default                     |
| --------------------------- | -------------------------------- | ------------------------------------------------------------------------------------ | --------- | ----------------------------- | ------------------------------- |
| `DELIVERY_SCHEDULED`        | Pengiriman ke Gudang Dijadwalkan | Truk dan slot gudang terkonfirmasi                                                   | Tidak     | Logistics                     | 1 hari kerja setelah release    |
| `OUT_FOR_DELIVERY`          | Dalam Pengiriman ke Gudang       | Barang keluar dari terminal menuju gudang                                            | Ya        | Transporter                   | Sesuai jadwal                   |
| `WAREHOUSE_ARRIVED`         | Tiba di Gudang                   | Kendaraan tiba di gerbang gudang                                                     | Ya        | Warehouse                     | Sesuai slot                     |
| `WAREHOUSE_UNLOADING`       | Pembongkaran di Gudang           | Barang sedang dibongkar                                                              | Tidak     | Warehouse                     | 4 jam setelah kedatangan        |
| `WAREHOUSE_RECEIVING`       | Pemeriksaan Penerimaan           | Kuantitas, identitas, dan kondisi diperiksa                                          | Tidak     | Warehouse dan Quality Control | 1 hari kerja                    |
| `RECEIVED_PARTIAL`          | Diterima Sebagian                | Sebagian barang diterima; selisih masih terbuka                                      | Tidak     | Warehouse                     | Resolusi 2 hari kerja           |
| `RECEIVED_DAMAGED`          | Diterima Rusak                   | Kerusakan ditemukan saat penerimaan                                                  | Tidak     | Warehouse dan Quality Control | Laporan 4 jam                   |
| `RECEIVED_COMPLETE`         | Diterima Lengkap                 | Kuantitas dan kondisi diterima sesuai toleransi                                      | Ya        | Warehouse                     | —                               |
| `PUTAWAY_IN_PROGRESS`       | Proses Putaway                   | Barang dipindahkan ke lokasi penyimpanan                                             | Tidak     | Warehouse                     | 1 hari kerja                    |
| `STOCK_AVAILABLE`           | Stok Tersedia                    | Putaway selesai dan stok dapat dipakai                                               | Terminal  | Warehouse                     | 1 hari kerja setelah penerimaan |
| `SHIPMENT_CANCELLED`        | Shipment Dibatalkan              | Pengiriman dibatalkan secara resmi                                                   | Terminal  | Logistics Manager             | —                               |
| `SHIPMENT_CLOSED_EXCEPTION` | Ditutup dengan Pengecualian      | Shipment ditutup dengan kehilangan, kerusakan, short shipment, atau keputusan bisnis | Terminal  | Supply Chain Manager          | —                               |

### Transisi Valid

Transisi normal:

```text
PO_DRAFT
→ PO_APPROVAL_PENDING
→ PO_APPROVED
→ PO_SENT
→ PO_CONFIRMED
→ GOODS_IN_PRODUCTION
→ GOODS_READY
→ BOOKING_REQUESTED
→ BOOKING_CONFIRMED
→ PICKUP_SCHEDULED
→ GOODS_PICKED_UP
→ ORIGIN_WAREHOUSE_RECEIVED
→ EXPORT_CUSTOMS_PENDING
→ EXPORT_CUSTOMS_CLEARED
→ DEPARTURE_PENDING
→ DEPARTED_ORIGIN
→ IN_TRANSIT
→ TRANSSHIPMENT
→ ARRIVED_DESTINATION_PORT
→ DISCHARGED
→ IMPORT_DOCUMENTS_PENDING
→ IMPORT_DECLARATION_SUBMITTED
→ CUSTOMS_REVIEW
→ DUTY_TAX_PENDING
→ DUTY_TAX_PAID
→ IMPORT_CUSTOMS_CLEARED
→ PORT_RELEASED
→ DELIVERY_SCHEDULED
→ OUT_FOR_DELIVERY
→ WAREHOUSE_ARRIVED
→ WAREHOUSE_UNLOADING
→ WAREHOUSE_RECEIVING
→ RECEIVED_COMPLETE
→ PUTAWAY_IN_PROGRESS
→ STOCK_AVAILABLE
```

Status opsional hanya dipakai saat kondisi terjadi:

| Status Asal                   | Status Tujuan                 | Kondisi                                           |
| ----------------------------- | ----------------------------- | ------------------------------------------------- |
| `IN_TRANSIT`                  | `TRANSSHIPMENT`               | Rute memakai transit atau alih muat               |
| `TRANSSHIPMENT`               | `IN_TRANSIT`                  | Sarana angkut lanjutan berangkat                  |
| `CUSTOMS_REVIEW`              | `CUSTOMS_PHYSICAL_INSPECTION` | Otoritas memerintahkan pemeriksaan fisik          |
| `CUSTOMS_REVIEW`              | `CUSTOMS_HOLD`                | Otoritas menahan barang                           |
| `CUSTOMS_PHYSICAL_INSPECTION` | `CUSTOMS_HOLD`                | Temuan belum selesai                              |
| `CUSTOMS_PHYSICAL_INSPECTION` | `DUTY_TAX_PENDING`            | Pemeriksaan selesai dan tagihan diterbitkan       |
| `CUSTOMS_HOLD`                | `CUSTOMS_REVIEW`              | Penyebab hold selesai; pemeriksaan dilanjutkan    |
| `WAREHOUSE_RECEIVING`         | `RECEIVED_PARTIAL`            | Kuantitas aktual kurang atau penerimaan terpisah  |
| `WAREHOUSE_RECEIVING`         | `RECEIVED_DAMAGED`            | Kerusakan ditemukan                               |
| `RECEIVED_PARTIAL`            | `RECEIVED_COMPLETE`           | Sisa barang diterima atau selisih disetujui       |
| `RECEIVED_DAMAGED`            | `RECEIVED_COMPLETE`           | Barang diterima setelah keputusan Quality Control |
| `RECEIVED_DAMAGED`            | `SHIPMENT_CLOSED_EXCEPTION`   | Barang ditolak, hilang, atau klaim ditutup        |
| Status nonterminal            | `SHIPMENT_CANCELLED`          | Pembatalan disetujui                              |
| Status nonterminal            | `SHIPMENT_CLOSED_EXCEPTION`   | Penyelesaian normal tidak mungkin                 |

Transisi mundur dilarang. Koreksi status salah memakai mekanisme pembatalan event, bukan perubahan riwayat.

### Data Wajib Setiap Event Status

| Field                      | Wajib       | Aturan                                                |
| -------------------------- | ----------- | ----------------------------------------------------- |
| `event_id`                 | Ya          | ID unik dan tidak dapat dipakai ulang                 |
| `entity_type`              | Ya          | `PO`, `SHIPMENT`, `CONTAINER`, `PACKAGE`, atau `ITEM` |
| `entity_id`                | Ya          | ID internal objek yang dilacak                        |
| `status_code`              | Ya          | Kode dari daftar status baku                          |
| `event_time`               | Ya          | Waktu kejadian menurut sumber                         |
| `recorded_at`              | Ya          | Waktu event diterima sistem                           |
| `timezone`                 | Ya          | Zona waktu sumber bila tersedia                       |
| `location_code`            | Ya          | UN/LOCODE, kode fasilitas, atau kode gudang           |
| `location_name`            | Ya          | Nama lokasi yang dapat dibaca pengguna                |
| `latitude` dan `longitude` | Kondisional | Wajib untuk GPS; opsional untuk event administratif   |
| `pic_type`                 | Ya          | Pengguna, organisasi, atau sistem                     |
| `pic_id`                   | Ya          | ID PIC atau integrasi                                 |
| `source_type`              | Ya          | Manual, API, EDI, GPS, IoT, atau batch import         |
| `source_system`            | Ya          | Nama sistem sumber                                    |
| `external_reference`       | Kondisional | Wajib untuk event dari pihak luar                     |
| `evidence_id`              | Kondisional | Wajib untuk milestone manual dan status pengecualian  |
| `sla_due_at`               | Kondisional | Wajib bila status memiliki SLA                        |
| `delay_reason_code`        | Kondisional | Wajib saat SLA terlewati                              |
| `notes`                    | Opsional    | Catatan operasional; tidak mengganti bukti            |
| `created_by`               | Ya          | Aktor yang membuat event                              |
| `correlation_id`           | Ya          | Penghubung event lintas sistem                        |
| `previous_event_hash`      | Disarankan  | Deteksi perubahan rantai audit                        |

Ketentuan waktu:

- `event_time` tidak boleh melebihi waktu server lebih dari toleransi konfigurasi.
- Event terlambat tetap memakai waktu kejadian asli.
- Selisih `recorded_at` dan `event_time` disimpan sebagai ingestion latency.
- Timestamp tanpa zona waktu ditolak pada batas integrasi.
- Perubahan ETA tidak mengganti ETA lama; sistem membuat versi baru.
- SLA dihitung memakai kalender kerja, hari libur, cutoff, dan zona waktu lokasi terkait.

### Lokasi

Lokasi wajib menggambarkan posisi saat event terjadi.

Prioritas identitas lokasi:

1. UN/LOCODE untuk negara, pelabuhan, bandara, dan kota.
2. Kode resmi terminal atau fasilitas.
3. Kode gudang internal.
4. Koordinat GPS untuk kendaraan atau perangkat.
5. Alamat tervalidasi bila kode belum tersedia.

Perubahan lokasi harus konsisten dengan rute. Perpindahan tidak masuk akal ditandai `LOCATION_ANOMALY` dan memerlukan verifikasi.

### PIC dan Tanggung Jawab

| Aktivitas                | Responsible            | Accountable           |
| ------------------------ | ---------------------- | --------------------- |
| Persetujuan PO           | Approver               | Procurement Manager   |
| Konfirmasi pemasok       | Supplier Coordinator   | Procurement Manager   |
| Booking dan pickup       | Logistics              | Logistics Manager     |
| Pengiriman internasional | Carrier atau Forwarder | Logistics Manager     |
| Dokumen dan clearance    | Customs Broker         | Import-Export Manager |
| Pembayaran bea dan pajak | Finance                | Finance Manager       |
| Pengiriman domestik      | Transporter            | Logistics Manager     |
| Penerimaan dan putaway   | Warehouse              | Warehouse Manager     |
| Pemeriksaan kondisi      | Quality Control        | Quality Manager       |
| Penutupan pengecualian   | Supply Chain Manager   | Head of Supply Chain  |

PIC dapat didelegasikan. Delegasi wajib memiliki masa berlaku, pemberi delegasi, penerima, dan cakupan wewenang.

### Sumber Data dan Prioritas

| Prioritas | Sumber                        | Contoh                                 |
| --------: | ----------------------------- | -------------------------------------- |
|         1 | Otoritas resmi                | Sistem kepabeanan, port authority      |
|         2 | Carrier atau terminal         | EDI carrier, terminal operating system |
|         3 | Sistem internal transaksional | ERP, WMS, TMS                          |
|         4 | Perangkat otomatis            | GPS, IoT seal, gate scanner            |
|         5 | Input manual terverifikasi    | Customs Broker, warehouse operator     |
|         6 | Input manual tanpa bukti      | Hanya status non-milestone sementara   |

Konflik sumber diselesaikan memakai prioritas, waktu kejadian, dan bukti. Sistem tidak menghapus event kalah prioritas; event ditandai `DISPUTED` atau `SUPERSEDED`.

### Bukti Status

| Status atau Milestone          | Bukti Minimum                                             |
| ------------------------------ | --------------------------------------------------------- |
| `PO_APPROVED`                  | Rekaman approval                                          |
| `PO_CONFIRMED`                 | Konfirmasi pemasok                                        |
| `GOODS_READY`                  | Ready notice atau packing list                            |
| `GOODS_PICKED_UP`              | Pickup receipt                                            |
| `EXPORT_CUSTOMS_CLEARED`       | Nomor persetujuan ekspor                                  |
| `DEPARTED_ORIGIN`              | Bill of Lading, Air Waybill, manifest, atau event carrier |
| `ARRIVED_DESTINATION_PORT`     | Arrival notice atau event terminal                        |
| `IMPORT_DECLARATION_SUBMITTED` | Nomor deklarasi kepabeanan                                |
| `DUTY_TAX_PAID`                | Bukti pembayaran atau respons resmi                       |
| `IMPORT_CUSTOMS_CLEARED`       | Persetujuan pengeluaran                                   |
| `PORT_RELEASED`                | Delivery order atau terminal release                      |
| `OUT_FOR_DELIVERY`             | Surat jalan                                               |
| `WAREHOUSE_ARRIVED`            | Gate-in record                                            |
| `RECEIVED_COMPLETE`            | Goods Receipt dan hasil hitung                            |
| `RECEIVED_DAMAGED`             | Foto, laporan kerusakan, dan berita acara                 |
| `STOCK_AVAILABLE`              | Putaway confirmation dari WMS                             |
| `SHIPMENT_CANCELLED`           | Persetujuan pembatalan                                    |
| `SHIPMENT_CLOSED_EXCEPTION`    | Keputusan penutupan dan dokumen klaim                     |

Bukti harus menyimpan checksum, tipe dokumen, penerbit, tanggal terbit, pemilik akses, dan retensi. Tautan eksternal tanpa salinan atau checksum tidak cukup untuk milestone kritis.

### SLA dan Keterlambatan

SLA status dimulai saat status prasyarat tercapai dan berhenti saat status target tercatat. Sistem menghitung:

- SLA target.
- Waktu berjalan.
- Waktu tersisa.
- Durasi keterlambatan.
- Waktu pause yang sah.
- Persentase kepatuhan.
- Prediksi pelanggaran berdasarkan ETA terbaru.

Tingkat peringatan:

| Kondisi              | Level      | Tindakan                                  |
| -------------------- | ---------- | ----------------------------------------- |
| Sisa waktu ≤ 25% SLA | `AT_RISK`  | Notifikasi PIC                            |
| SLA terlewati        | `BREACHED` | Eskalasi ke atasan PIC                    |
| Terlambat > 25% SLA  | `CRITICAL` | Eskalasi ke pemilik proses                |
| Terlambat > 100% SLA | `SEVERE`   | Eskalasi manajemen dan tindakan pemulihan |

Pause SLA hanya sah untuk kondisi yang ditetapkan kontrak atau kebijakan, seperti menunggu keputusan otoritas, force majeure, atau permintaan resmi pemilik barang. Pause wajib memiliki waktu mulai, waktu selesai, alasan, bukti, dan pemberi persetujuan.

### Alasan Keterlambatan

Saat SLA terlewati, PIC wajib memilih satu alasan utama dan dapat menambah alasan pendukung.

| Kode                         | Kategori                                    |
| ---------------------------- | ------------------------------------------- |
| `SUPPLIER_PRODUCTION_DELAY`  | Produksi pemasok terlambat                  |
| `DOCUMENT_INCOMPLETE`        | Dokumen belum lengkap                       |
| `DOCUMENT_ERROR`             | Dokumen salah atau tidak konsisten          |
| `BOOKING_UNAVAILABLE`        | Ruang angkut tidak tersedia                 |
| `CARRIER_ROLLOVER`           | Pengiriman dipindahkan ke jadwal berikutnya |
| `VESSEL_OR_FLIGHT_DELAY`     | Kapal atau penerbangan terlambat            |
| `PORT_CONGESTION`            | Kepadatan pelabuhan atau terminal           |
| `TRANSSHIPMENT_MISSED`       | Koneksi transit terlewat                    |
| `CUSTOMS_REVIEW`             | Pemeriksaan kepabeanan                      |
| `CUSTOMS_HOLD`               | Penahanan oleh otoritas                     |
| `PERMIT_PENDING`             | Izin impor atau ekspor belum terbit         |
| `DUTY_TAX_PAYMENT_DELAY`     | Pembayaran bea dan pajak terlambat          |
| `TERMINAL_RELEASE_DELAY`     | Pelepasan terminal terlambat                |
| `TRANSPORT_CAPACITY`         | Kendaraan tidak tersedia                    |
| `WAREHOUSE_CAPACITY`         | Slot atau kapasitas gudang tidak tersedia   |
| `QUALITY_ISSUE`              | Masalah mutu atau kerusakan                 |
| `QUANTITY_DISCREPANCY`       | Selisih kuantitas                           |
| `WEATHER`                    | Cuaca                                       |
| `FORCE_MAJEURE`              | Keadaan kahar                               |
| `SYSTEM_INTEGRATION_FAILURE` | Gangguan integrasi                          |
| `DATA_ENTRY_DELAY`           | Keterlambatan input                         |
| `OTHER`                      | Alasan lain; catatan wajib                  |

Setiap keterlambatan wajib memiliki:

- Pemilik tindakan.
- Target penyelesaian.
- Dampak terhadap ETA.
- Tindakan korektif.
- Bukti pendukung.
- Waktu pembaruan terakhir.

### Larangan Lompat Status

Lompat status berarti status baru melewati satu atau lebih milestone wajib. Sistem menolak lompat status secara default.

Lompat hanya diizinkan bila:

1. Event sebelumnya terjadi tetapi belum masuk akibat gangguan integrasi.
2. Data historis dimigrasikan.
3. Proses dimulai sebelum sistem aktif.
4. Otoritas atau carrier mengirim event gabungan.
5. Pemulihan bencana membutuhkan rekonstruksi riwayat.

Otorisasi lompat status wajib memenuhi semua syarat:

- Pengguna memiliki hak `STATUS_OVERRIDE`.
- Approver berbeda dari pembuat permintaan.
- Alasan memakai kode baku.
- Bukti setiap milestone yang dilewati tersedia.
- `event_time` tiap milestone direkonstruksi bila diketahui.
- Dampak SLA dihitung ulang.
- Audit log menyimpan status asal, status tujuan, milestone terlewati, pemohon, approver, waktu, alasan, dan bukti.
- Notifikasi dikirim kepada pemilik proses.
- Status terminal memerlukan persetujuan manager terkait.

Sistem tetap membuat event perantara hasil rekonstruksi. Sistem tidak boleh langsung mengganti status terakhir tanpa riwayat.

### Koreksi, Pembatalan, dan Reopen

- Event salah tidak dihapus.
- Koreksi membuat event baru dengan `correction_of_event_id`.
- Event lama ditandai `SUPERSEDED`.
- Pembatalan milestone memerlukan alasan dan persetujuan.
- Reopen dari `STOCK_AVAILABLE`, `SHIPMENT_CANCELLED`, atau `SHIPMENT_CLOSED_EXCEPTION` memerlukan hak `STATUS_REOPEN`.
- Reopen wajib membuat kasus pengecualian dan menetapkan PIC.
- Koreksi tidak boleh mengubah dokumen sumber asli.
- Perhitungan SLA dan laporan harus dapat dijalankan ulang dari event log.

### Validasi Otomatis

Sistem wajib menolak atau menandai:

- Status tidak dikenal.
- Transisi tidak valid.
- Timestamp tanpa zona waktu.
- `event_time` sebelum event prasyarat tanpa koreksi resmi.
- Lokasi tidak sesuai rute.
- Milestone manual tanpa bukti.
- Status terminal tanpa otorisasi.
- Duplikasi berdasarkan `source_system`, `external_reference`, `status_code`, dan `event_time`.
- Event integrasi tanpa signature, credential, atau kontrol autentikasi yang sah.
- Perubahan ETA tanpa alasan.
- SLA breach tanpa alasan keterlambatan setelah masa tenggang.
- Penerimaan melebihi kuantitas PO tanpa toleransi atau persetujuan.

### Notifikasi dan Eskalasi

Notifikasi dipicu oleh:

- Milestone utama tercapai.
- ETA berubah melewati toleransi.
- SLA berisiko atau terlewati.
- Customs hold.
- Dokumen ditolak.
- Barang rusak, hilang, atau kurang.
- Transisi ditolak.
- Permintaan override, reopen, atau pembatalan.
- Shipment tidak memiliki event baru melebihi ambang rute.

Notifikasi wajib menyertakan entity ID, status, lokasi, waktu, PIC, dampak, tindakan berikutnya, dan tautan ke bukti.

### Tampilan Timeline

Timeline pengguna harus menampilkan:

- Status dan fase.
- Waktu kejadian serta waktu pencatatan.
- Lokasi.
- PIC atau organisasi sumber.
- Bukti.
- SLA dan keterlambatan.
- ETA awal, ETA terbaru, dan riwayat perubahan.
- Status parsial per container, package, atau item.
- Event koreksi, override, dan pengecualian.
- Event yang diperselisihkan tanpa menyembunyikan riwayat.

Warna bukan satu-satunya penanda. Gunakan label teks dan ikon agar status tetap dapat dipahami pengguna dengan gangguan penglihatan warna.

### Audit dan Retensi

- Semua event bersifat append-only.
- Setiap perubahan menyimpan aktor, waktu, alamat sumber, alasan, dan nilai sebelum-sesudah.
- Akses bukti dicatat.
- Retensi mengikuti regulasi kepabeanan, pajak, kontrak, dan kebijakan perusahaan.
- Ekspor audit harus menghasilkan urutan event lengkap dan dapat diverifikasi.
- Data pribadi dibatasi sesuai peran dan kebutuhan operasional.
- Penghapusan sesuai retensi tidak boleh merusak integritas referensial; gunakan anonymization bila diwajibkan.

### Indikator Kinerja

- Persentase shipment tepat waktu.
- Rata-rata lead time per fase.
- Durasi customs clearance.
- Durasi port dwell.
- Durasi penerimaan dan putaway.
- Persentase SLA breach.
- Jumlah status override.
- Jumlah koreksi manual.
- Persentase milestone dengan bukti lengkap.
- Latensi integrasi per sumber.
- Persentase shipment tanpa update.
- Akurasi ETA.
- Tingkat kerusakan dan selisih kuantitas.
- Waktu penyelesaian pengecualian.

Override, koreksi, dan input manual tinggi menjadi indikator masalah kualitas data atau proses; bukan metode normal untuk menyelesaikan shipment.

## Dokumen dan Data Utama

### Prinsip Pengelolaan Data

- Setiap transaksi memakai ID unik internal.
- Nomor dokumen bisnis disimpan terpisah dari ID internal.
- Dokumen mendukung revisi tanpa menimpa versi lama.
- Nilai uang menyimpan mata uang, nilai asli, kurs, dan nilai dasar.
- Tanggal dan waktu disimpan dengan zona waktu.
- Kuantitas menyimpan satuan ukur.
- Dokumen fisik disimpan sebagai lampiran; metadata tetap terstruktur.
- Perubahan status, nilai, dan dokumen masuk audit trail.
- Data sensitif dibatasi berdasarkan peran dan organisasi.
- Penghapusan data transaksi memakai soft delete atau status pembatalan.
- Relasi mendukung satu PO ke banyak shipment dan satu shipment ke banyak PO.

### Purchase Order

Purchase Order atau PO menjadi awal komitmen pembelian dan dasar pelacakan barang.

| Data                    | Keterangan                              |
| ----------------------- | --------------------------------------- |
| `po_id`                 | ID internal unik                        |
| `po_number`             | Nomor PO dari buyer                     |
| `po_date`               | Tanggal penerbitan                      |
| `buyer_id`              | Buyer pemilik PO                        |
| `supplier_id`           | Supplier tujuan PO                      |
| `company_id`            | Entitas legal pemesan                   |
| `origin_country`        | Negara asal barang                      |
| `destination_country`   | Negara tujuan                           |
| `incoterm_code`         | Incoterms, misalnya `FOB`, `CIF`, `DAP` |
| `incoterm_location`     | Lokasi penyerahan sesuai Incoterms      |
| `currency`              | Mata uang transaksi                     |
| `exchange_rate`         | Kurs ke mata uang dasar                 |
| `payment_terms`         | Termin pembayaran                       |
| `expected_ship_date`    | Rencana tanggal pengiriman              |
| `expected_arrival_date` | Rencana tanggal tiba                    |
| `subtotal`              | Total sebelum pajak dan biaya           |
| `tax_amount`            | Nilai pajak komersial                   |
| `freight_amount`        | Biaya angkut pada PO                    |
| `insurance_amount`      | Biaya asuransi pada PO                  |
| `total_amount`          | Total PO                                |
| `status`                | Status siklus PO                        |
| `revision_number`       | Nomor revisi                            |
| `created_by`            | Pembuat PO                              |
| `approved_by`           | Pemberi persetujuan                     |
| `approved_at`           | Waktu persetujuan                       |

Status minimum:

`DRAFT`, `PENDING_APPROVAL`, `APPROVED`, `PARTIALLY_SHIPPED`, `FULLY_SHIPPED`, `PARTIALLY_RECEIVED`, `CLOSED`, `CANCELLED`.

Aturan utama:

- `po_number` unik per buyer atau entitas legal.
- PO wajib memiliki minimal satu item.
- PO yang sudah dikirim tidak boleh dihapus.
- Perubahan kuantitas, harga, supplier, atau Incoterms setelah persetujuan membuat revisi baru.
- Total penerimaan per item tidak boleh melebihi toleransi PO tanpa persetujuan.

### Item PO

Item menyimpan rincian barang yang dibeli.

| Data                      | Keterangan                  |
| ------------------------- | --------------------------- |
| `po_item_id`              | ID item PO                  |
| `po_id`                   | Referensi PO                |
| `line_number`             | Nomor baris                 |
| `sku`                     | Kode barang internal        |
| `supplier_item_code`      | Kode barang supplier        |
| `description`             | Deskripsi komersial         |
| `technical_specification` | Spesifikasi teknis          |
| `hs_code_id`              | Referensi HS code           |
| `country_of_origin`       | Negara asal barang          |
| `ordered_quantity`        | Kuantitas dipesan           |
| `unit_of_measure`         | Satuan                      |
| `unit_price`              | Harga per unit              |
| `discount_amount`         | Diskon                      |
| `line_amount`             | Total nilai baris           |
| `net_weight`              | Berat bersih                |
| `gross_weight`            | Berat kotor                 |
| `volume`                  | Volume                      |
| `package_count`           | Jumlah kemasan              |
| `batch_required`          | Penanda pelacakan batch     |
| `serial_required`         | Penanda pelacakan serial    |
| `expiry_required`         | Penanda tanggal kedaluwarsa |
| `dangerous_goods_code`    | Kode barang berbahaya       |
| `status`                  | Status item                 |

Kuantitas item dilacak terpisah:

- Dipesan.
- Dialokasikan ke shipment.
- Dikapalkan.
- Tiba.
- Diajukan ke bea cukai.
- Dilepas bea cukai.
- Diterima.
- Ditolak.
- Kurang atau lebih.

### Supplier

Supplier menjadi pihak penjual atau pengirim barang.

| Data                  | Keterangan                      |
| --------------------- | ------------------------------- |
| `supplier_id`         | ID internal                     |
| `supplier_code`       | Kode supplier                   |
| `legal_name`          | Nama legal                      |
| `trade_name`          | Nama dagang                     |
| `tax_id`              | Nomor pajak                     |
| `registration_number` | Nomor registrasi perusahaan     |
| `country`             | Negara                          |
| `address`             | Alamat                          |
| `contact_name`        | Kontak utama                    |
| `email`               | Email                           |
| `phone`               | Telepon                         |
| `bank_details_ref`    | Referensi data bank terenkripsi |
| `default_currency`    | Mata uang utama                 |
| `default_incoterm`    | Incoterms bawaan                |
| `compliance_status`   | Status kepatuhan                |
| `active`              | Status aktif                    |

Data kepatuhan dapat mencakup daftar sanksi, izin usaha, sertifikasi produk, sertifikat asal, dan tanggal kedaluwarsa dokumen.

### Buyer

Buyer menjadi pihak pembeli dan pemilik proses pengadaan.

| Data                   | Keterangan           |
| ---------------------- | -------------------- |
| `buyer_id`             | ID internal          |
| `buyer_code`           | Kode buyer           |
| `legal_name`           | Nama legal           |
| `tax_id`               | Nomor pajak          |
| `company_id`           | Entitas legal        |
| `department`           | Departemen           |
| `cost_center`          | Pusat biaya          |
| `address`              | Alamat               |
| `contact_name`         | Kontak utama         |
| `email`                | Email                |
| `phone`                | Telepon              |
| `default_warehouse_id` | Gudang tujuan bawaan |
| `active`               | Status aktif         |

### Shipment

Shipment menjadi unit utama pelacakan perjalanan barang. Satu shipment dapat membawa item dari beberapa PO. Satu PO dapat dibagi ke beberapa shipment.

| Data                      | Keterangan                                        |
| ------------------------- | ------------------------------------------------- |
| `shipment_id`             | ID internal                                       |
| `shipment_number`         | Nomor shipment internal                           |
| `shipment_type`           | `IMPORT` atau `EXPORT`                            |
| `transport_mode`          | `SEA`, `AIR`, `ROAD`, `RAIL`, atau `MULTIMODAL`   |
| `service_type`            | FCL, LCL, air freight, courier, atau layanan lain |
| `forwarder_id`            | Forwarder utama                                   |
| `carrier_id`              | Pelayaran, maskapai, atau carrier                 |
| `origin_location`         | Lokasi asal                                       |
| `port_of_loading`         | Pelabuhan atau bandara muat                       |
| `port_of_discharge`       | Pelabuhan atau bandara bongkar                    |
| `final_destination`       | Tujuan akhir                                      |
| `booking_number`          | Nomor booking carrier                             |
| `planned_departure_at`    | ETD awal                                          |
| `estimated_departure_at`  | ETD terbaru                                       |
| `actual_departure_at`     | ATD                                               |
| `planned_arrival_at`      | ETA awal                                          |
| `estimated_arrival_at`    | ETA terbaru                                       |
| `actual_arrival_at`       | ATA                                               |
| `customs_status`          | Status kepabeanan                                 |
| `shipment_status`         | Status shipment                                   |
| `total_packages`          | Total kemasan                                     |
| `total_net_weight`        | Total berat bersih                                |
| `total_gross_weight`      | Total berat kotor                                 |
| `total_volume`            | Total volume                                      |
| `cargo_value`             | Nilai barang                                      |
| `currency`                | Mata uang nilai barang                            |
| `insurance_policy_number` | Nomor polis                                       |
| `temperature_requirement` | Persyaratan suhu                                  |
| `dangerous_goods`         | Penanda barang berbahaya                          |

Status minimum:

`PLANNED`, `BOOKED`, `PICKED_UP`, `DEPARTED`, `IN_TRANSIT`, `ARRIVED`, `CUSTOMS_PROCESS`, `CUSTOMS_RELEASED`, `DELIVERED`, `CLOSED`, `CANCELLED`.

Setiap perubahan ETA, lokasi, status, atau pengecualian disimpan sebagai event shipment dengan waktu kejadian, waktu pencatatan, sumber, dan pelaku.

### Alokasi Item ke Shipment

Tabel penghubung menjaga pelacakan kuantitas PO dalam setiap shipment.

| Data                   | Keterangan                 |
| ---------------------- | -------------------------- |
| `shipment_item_id`     | ID alokasi                 |
| `shipment_id`          | Referensi shipment         |
| `po_item_id`           | Referensi item PO          |
| `shipped_quantity`     | Kuantitas dikirim          |
| `unit_of_measure`      | Satuan                     |
| `package_count`        | Jumlah kemasan             |
| `net_weight`           | Berat bersih               |
| `gross_weight`         | Berat kotor                |
| `container_id`         | Container terkait bila ada |
| `invoice_item_id`      | Baris invoice terkait      |
| `packing_list_item_id` | Baris packing list terkait |

Jumlah `shipped_quantity` seluruh alokasi tidak boleh melebihi kuantitas PO dan toleransi yang disetujui.

### Container

Container dipakai untuk shipment laut atau multimoda.

| Data                    | Keterangan                                    |
| ----------------------- | --------------------------------------------- |
| `container_id`          | ID internal                                   |
| `shipment_id`           | Referensi shipment                            |
| `container_number`      | Nomor container ISO 6346                      |
| `container_type`        | Tipe, misalnya `20GP`, `40GP`, `40HC`, `20RF` |
| `seal_number`           | Nomor segel                                   |
| `carrier_seal_number`   | Segel carrier                                 |
| `tare_weight`           | Berat kosong                                  |
| `gross_weight`          | Berat kotor                                   |
| `verified_gross_mass`   | Verified Gross Mass                           |
| `package_count`         | Jumlah kemasan                                |
| `temperature_set_point` | Setelan suhu reefer                           |
| `pickup_at`             | Waktu pengambilan                             |
| `gate_in_at`            | Waktu masuk terminal                          |
| `loaded_at`             | Waktu dimuat                                  |
| `discharged_at`         | Waktu dibongkar                               |
| `gate_out_at`           | Waktu keluar terminal                         |
| `returned_at`           | Waktu container kosong dikembalikan           |
| `detention_free_until`  | Batas bebas detention                         |
| `demurrage_free_until`  | Batas bebas demurrage                         |
| `status`                | Status container                              |

Validasi `container_number` memakai format dan check digit ISO 6346.

### Vessel atau Flight

Perjalanan carrier disimpan sebagai transport leg. Shipment multimoda dapat memiliki beberapa leg.

| Data                     | Keterangan             |
| ------------------------ | ---------------------- |
| `transport_leg_id`       | ID leg                 |
| `shipment_id`            | Referensi shipment     |
| `sequence_number`        | Urutan perjalanan      |
| `mode`                   | Moda transportasi      |
| `carrier_id`             | Carrier                |
| `vessel_name`            | Nama kapal             |
| `imo_number`             | Nomor IMO kapal        |
| `voyage_number`          | Nomor voyage           |
| `flight_number`          | Nomor penerbangan      |
| `vehicle_number`         | Nomor kendaraan        |
| `departure_location`     | Lokasi keberangkatan   |
| `arrival_location`       | Lokasi kedatangan      |
| `scheduled_departure_at` | Jadwal berangkat       |
| `actual_departure_at`    | Waktu berangkat aktual |
| `scheduled_arrival_at`   | Jadwal tiba            |
| `actual_arrival_at`      | Waktu tiba aktual      |
| `status`                 | Status leg             |

Untuk moda laut, `vessel_name`, `voyage_number`, dan pelabuhan wajib. Untuk moda udara, `flight_number`, bandara asal, dan bandara tujuan wajib.

### Forwarder

Forwarder mengelola booking, transportasi, dokumen, atau proses kepabeanan.

| Data                  | Keterangan                                           |
| --------------------- | ---------------------------------------------------- |
| `forwarder_id`        | ID internal                                          |
| `forwarder_code`      | Kode forwarder                                       |
| `legal_name`          | Nama legal                                           |
| `tax_id`              | Nomor pajak                                          |
| `license_number`      | Nomor izin                                           |
| `license_expiry_date` | Masa berlaku izin                                    |
| `country`             | Negara                                               |
| `address`             | Alamat                                               |
| `contact_name`        | Kontak operasional                                   |
| `email`               | Email                                                |
| `phone`               | Telepon                                              |
| `service_scope`       | Freight, trucking, customs brokerage, atau kombinasi |
| `active`              | Status aktif                                         |

Shipment dapat memiliki beberapa penyedia dengan peran berbeda: origin forwarder, destination forwarder, customs broker, trucking provider, dan carrier.

### Incoterms

Incoterms menentukan pembagian biaya, risiko, dan tanggung jawab antara buyer dan supplier.

| Data                   | Keterangan                         |
| ---------------------- | ---------------------------------- |
| `incoterm_code`        | Kode resmi                         |
| `version`              | Versi, misalnya `2020`             |
| `named_place`          | Tempat atau pelabuhan yang disebut |
| `risk_transfer_point`  | Titik perpindahan risiko           |
| `cost_responsibility`  | Ringkasan pembagian biaya          |
| `transport_mode_scope` | Semua moda atau laut saja          |

Kode yang didukung minimal:

- Semua moda: `EXW`, `FCA`, `CPT`, `CIP`, `DAP`, `DPU`, `DDP`.
- Laut dan perairan darat: `FAS`, `FOB`, `CFR`, `CIF`.

Sistem wajib menyimpan kode, versi, dan named place. Kode saja tidak cukup menentukan kewajiban transaksi.

### HS Code

HS code menentukan klasifikasi barang untuk tarif, pembatasan, izin, dan pelaporan kepabeanan.

| Data                  | Keterangan                    |
| --------------------- | ----------------------------- |
| `hs_code_id`          | ID internal                   |
| `country`             | Negara penerapan tarif        |
| `hs_code`             | Kode klasifikasi              |
| `description`         | Deskripsi resmi               |
| `effective_from`      | Awal masa berlaku             |
| `effective_until`     | Akhir masa berlaku            |
| `import_duty_rate`    | Tarif bea masuk               |
| `export_duty_rate`    | Tarif bea keluar              |
| `vat_rate`            | Tarif pajak pertambahan nilai |
| `income_tax_rate`     | Tarif pajak penghasilan impor |
| `unit_requirement`    | Satuan pelaporan wajib        |
| `permit_requirement`  | Izin atau larangan terkait    |
| `preferential_tariff` | Skema tarif preferensi        |
| `status`              | Aktif atau tidak aktif        |

HS code harus berversi dan berbasis negara. Perubahan tarif tidak boleh mengubah perhitungan historis.

### Commercial Invoice

Commercial invoice menjadi dasar nilai transaksi dan deklarasi kepabeanan.

| Data                  | Keterangan             |
| --------------------- | ---------------------- |
| `invoice_id`          | ID internal            |
| `invoice_number`      | Nomor invoice supplier |
| `invoice_date`        | Tanggal invoice        |
| `supplier_id`         | Penerbit               |
| `buyer_id`            | Penerima               |
| `shipment_id`         | Shipment terkait       |
| `currency`            | Mata uang              |
| `incoterm_code`       | Incoterms              |
| `incoterm_location`   | Named place            |
| `payment_terms`       | Termin pembayaran      |
| `subtotal`            | Nilai barang           |
| `freight_amount`      | Biaya freight          |
| `insurance_amount`    | Biaya asuransi         |
| `other_charge_amount` | Biaya lain             |
| `discount_amount`     | Diskon                 |
| `tax_amount`          | Pajak komersial        |
| `total_amount`        | Total invoice          |
| `exchange_rate`       | Kurs                   |
| `status`              | Status invoice         |
| `revision_number`     | Nomor revisi           |

Setiap baris invoice memuat referensi item PO, deskripsi, HS code, negara asal, kuantitas, satuan, harga unit, dan nilai total.

Validasi utama:

- Total baris sesuai total invoice.
- Mata uang konsisten.
- Kuantitas invoice sesuai barang yang dikirim.
- Perbedaan harga terhadap PO melewati toleransi masuk alur persetujuan.
- Nomor invoice unik per supplier dan tahun fiskal sesuai aturan organisasi.

### Packing List

Packing list menjelaskan susunan fisik barang.

| Data                  | Keterangan       |
| --------------------- | ---------------- |
| `packing_list_id`     | ID internal      |
| `packing_list_number` | Nomor dokumen    |
| `packing_list_date`   | Tanggal dokumen  |
| `supplier_id`         | Penerbit         |
| `shipment_id`         | Shipment terkait |
| `total_packages`      | Jumlah kemasan   |
| `total_net_weight`    | Berat bersih     |
| `total_gross_weight`  | Berat kotor      |
| `total_volume`        | Volume           |
| `status`              | Status           |
| `revision_number`     | Nomor revisi     |

Setiap baris packing list memuat:

- Referensi item PO.
- Container.
- Nomor pallet, carton, crate, drum, atau package.
- Jenis kemasan.
- Kuantitas.
- Berat bersih dan kotor.
- Dimensi dan volume.
- Batch, lot, serial number, atau tanggal kedaluwarsa bila relevan.
- Shipping mark.

Total baris harus cocok dengan total header dan data shipment.

### Bill of Lading atau Airway Bill

Bill of Lading digunakan untuk angkutan laut. Airway Bill digunakan untuk angkutan udara.

| Data                     | Keterangan                                                |
| ------------------------ | --------------------------------------------------------- |
| `transport_document_id`  | ID internal                                               |
| `document_type`          | `BOL`, `SEA_WAYBILL`, `AWB`, atau `HOUSE_AWB`             |
| `document_number`        | Nomor B/L atau AWB                                        |
| `master_document_number` | Nomor master bila memakai house document                  |
| `shipment_id`            | Shipment terkait                                          |
| `shipper_id`             | Pengirim                                                  |
| `consignee_id`           | Penerima                                                  |
| `notify_party_id`        | Pihak yang diberi notifikasi                              |
| `carrier_id`             | Carrier                                                   |
| `forwarder_id`           | Forwarder                                                 |
| `place_of_receipt`       | Tempat penerimaan awal                                    |
| `port_of_loading`        | Pelabuhan atau bandara muat                               |
| `port_of_discharge`      | Pelabuhan atau bandara bongkar                            |
| `place_of_delivery`      | Tempat penyerahan akhir                                   |
| `on_board_date`          | Tanggal on-board                                          |
| `issue_date`             | Tanggal penerbitan                                        |
| `freight_terms`          | Prepaid atau collect                                      |
| `original_count`         | Jumlah dokumen asli                                       |
| `release_type`           | Original, telex release, express release, atau electronic |
| `goods_description`      | Deskripsi barang                                          |
| `package_count`          | Jumlah kemasan                                            |
| `gross_weight`           | Berat kotor                                               |
| `volume`                 | Volume                                                    |
| `status`                 | Status dokumen                                            |

Nomor dokumen harus unik per carrier. Perubahan consignee, jumlah paket, berat, atau lokasi setelah penerbitan membuat revisi atau amendment.

### Dokumen Bea Cukai

Dokumen bea cukai menyimpan deklarasi, izin, hasil pemeriksaan, pembayaran, dan keputusan pelepasan barang. Jenis dokumen mengikuti negara dan arah transaksi.

| Data                     | Keterangan                                                |
| ------------------------ | --------------------------------------------------------- |
| `customs_declaration_id` | ID deklarasi                                              |
| `shipment_id`            | Shipment terkait                                          |
| `declaration_type`       | Impor, ekspor, transit, kawasan berikat, atau jenis lokal |
| `declaration_number`     | Nomor pendaftaran                                         |
| `registration_date`      | Tanggal pendaftaran                                       |
| `customs_office_code`    | Kantor bea cukai                                          |
| `importer_exporter_id`   | Importir atau eksportir                                   |
| `broker_id`              | Customs broker                                            |
| `customs_value`          | Nilai pabean                                              |
| `currency`               | Mata uang                                                 |
| `exchange_rate`          | Kurs kepabeanan                                           |
| `duty_amount`            | Bea masuk atau keluar                                     |
| `vat_amount`             | Pajak pertambahan nilai                                   |
| `income_tax_amount`      | Pajak penghasilan                                         |
| `excise_amount`          | Cukai                                                     |
| `other_tax_amount`       | Pungutan lain                                             |
| `payment_reference`      | Referensi pembayaran                                      |
| `channel`                | Jalur pemeriksaan                                         |
| `inspection_status`      | Status pemeriksaan                                        |
| `release_number`         | Nomor persetujuan pengeluaran                             |
| `release_date`           | Tanggal pelepasan                                         |
| `status`                 | Status deklarasi                                          |
| `revision_number`        | Nomor revisi                                              |

Rincian deklarasi per item memuat HS code, uraian, kuantitas, satuan, negara asal, nilai barang, freight, insurance, nilai pabean, tarif, fasilitas, dan pungutan.

Dokumen pendukung dapat mencakup:

- Commercial invoice.
- Packing list.
- Bill of Lading atau Airway Bill.
- Certificate of Origin.
- Izin impor atau ekspor.
- Sertifikat karantina.
- Sertifikat kesehatan atau keamanan produk.
- Polis asuransi.
- Bukti pembayaran pungutan.
- Hasil pemeriksaan fisik.
- Persetujuan pelepasan barang.

Status minimum:

`DRAFT`, `SUBMITTED`, `REGISTERED`, `DOCUMENT_REVIEW`, `PHYSICAL_INSPECTION`, `PAYMENT_PENDING`, `PAID`, `RELEASED`, `REJECTED`, `AMENDED`, `CANCELLED`.

### Biaya

Biaya menyimpan estimasi, tagihan aktual, alokasi, dan pembayaran sepanjang proses.

| Data                     | Keterangan                       |
| ------------------------ | -------------------------------- |
| `cost_id`                | ID biaya                         |
| `shipment_id`            | Shipment terkait                 |
| `po_id`                  | PO terkait bila relevan          |
| `container_id`           | Container terkait bila relevan   |
| `cost_type`              | Jenis biaya                      |
| `vendor_id`              | Penagih                          |
| `invoice_number`         | Nomor invoice vendor             |
| `invoice_date`           | Tanggal invoice                  |
| `currency`               | Mata uang                        |
| `estimated_amount`       | Nilai estimasi                   |
| `actual_amount`          | Nilai aktual                     |
| `tax_amount`             | Pajak                            |
| `exchange_rate`          | Kurs                             |
| `base_currency_amount`   | Nilai dalam mata uang dasar      |
| `allocation_method`      | Metode alokasi                   |
| `responsible_party`      | Buyer, supplier, atau pihak lain |
| `payment_status`         | Status pembayaran                |
| `due_date`               | Jatuh tempo                      |
| `paid_at`                | Waktu pembayaran                 |
| `dispute_status`         | Status sengketa                  |
| `supporting_document_id` | Dokumen pendukung                |

Jenis biaya minimum:

- Freight.
- Insurance.
- Origin handling.
- Destination handling.
- Customs brokerage.
- Import duty.
- Export duty.
- VAT dan pajak lain.
- Storage.
- Demurrage.
- Detention.
- Port atau airport charge.
- Trucking.
- Inspection.
- Quarantine.
- Documentation.
- Bank charge.
- Penalty.
- Biaya lain.

Biaya dapat dialokasikan ke PO atau item berdasarkan nilai, berat, volume, kuantitas, container, atau alokasi manual. Metode dan hasil alokasi wajib tersimpan untuk audit landed cost.

### Goods Receipt

Goods Receipt mencatat penerimaan fisik barang di gudang atau lokasi tujuan.

| Data                   | Keterangan            |
| ---------------------- | --------------------- |
| `goods_receipt_id`     | ID penerimaan         |
| `receipt_number`       | Nomor penerimaan      |
| `warehouse_id`         | Gudang penerima       |
| `shipment_id`          | Shipment terkait      |
| `po_id`                | PO terkait            |
| `received_at`          | Waktu penerimaan      |
| `received_by`          | Petugas penerima      |
| `delivery_note_number` | Nomor surat jalan     |
| `vehicle_number`       | Nomor kendaraan       |
| `seal_number`          | Nomor segel saat tiba |
| `seal_condition`       | Kondisi segel         |
| `inspection_status`    | Status pemeriksaan    |
| `status`               | Status penerimaan     |
| `notes`                | Catatan               |

Setiap baris Goods Receipt memuat:

| Data                    | Keterangan                  |
| ----------------------- | --------------------------- |
| `goods_receipt_item_id` | ID baris penerimaan         |
| `po_item_id`            | Item PO                     |
| `shipment_item_id`      | Item shipment               |
| `sku`                   | Kode barang                 |
| `expected_quantity`     | Kuantitas diharapkan        |
| `received_quantity`     | Kuantitas diterima          |
| `accepted_quantity`     | Kuantitas diterima baik     |
| `rejected_quantity`     | Kuantitas ditolak           |
| `damaged_quantity`      | Kuantitas rusak             |
| `short_quantity`        | Kuantitas kurang            |
| `over_quantity`         | Kuantitas lebih             |
| `unit_of_measure`       | Satuan                      |
| `batch_number`          | Nomor batch                 |
| `serial_number`         | Nomor serial                |
| `expiry_date`           | Tanggal kedaluwarsa         |
| `warehouse_location`    | Bin atau lokasi penyimpanan |
| `quality_status`        | Status kualitas             |
| `discrepancy_reason`    | Alasan selisih              |

Status minimum:

`DRAFT`, `RECEIVING`, `INSPECTION_PENDING`, `PARTIALLY_ACCEPTED`, `ACCEPTED`, `REJECTED`, `POSTED`, `CANCELLED`.

Goods Receipt berstatus `POSTED` memperbarui stok gudang. Pembatalan setelah posting wajib memakai transaksi reversal, bukan menghapus dokumen.

### Lampiran Dokumen

Semua dokumen dapat memiliki satu atau lebih lampiran.

| Data                  | Keterangan            |
| --------------------- | --------------------- |
| `attachment_id`       | ID lampiran           |
| `entity_type`         | Jenis entitas pemilik |
| `entity_id`           | ID entitas pemilik    |
| `document_type`       | Jenis dokumen         |
| `file_name`           | Nama file             |
| `mime_type`           | Tipe media            |
| `file_size`           | Ukuran file           |
| `storage_key`         | Referensi penyimpanan |
| `checksum`            | Hash integritas       |
| `version`             | Versi                 |
| `issued_at`           | Tanggal terbit        |
| `expires_at`          | Tanggal kedaluwarsa   |
| `uploaded_by`         | Pengunggah            |
| `uploaded_at`         | Waktu unggah          |
| `verification_status` | Status verifikasi     |
| `verified_by`         | Pemeriksa             |
| `verified_at`         | Waktu verifikasi      |

File tidak boleh dieksekusi langsung. Sistem memvalidasi tipe, ukuran, malware, checksum, dan hak akses sebelum file tersedia.

### Relasi Data Utama

- Buyer membuat banyak PO.
- Supplier menerima banyak PO.
- PO memiliki banyak item.
- PO dan shipment berelasi banyak-ke-banyak melalui alokasi item.
- Shipment memiliki banyak container dan transport leg.
- Shipment memiliki satu atau lebih invoice, packing list, dan dokumen transportasi.
- Shipment memiliki nol atau lebih deklarasi bea cukai.
- Shipment, PO, item, dan container dapat menerima biaya.
- Shipment menghasilkan satu atau lebih Goods Receipt.
- Goods Receipt mereferensikan item PO dan item shipment.
- Semua entitas dapat memiliki lampiran, komentar, event, dan audit trail.

### Rekonsiliasi Data

Sistem menjalankan pemeriksaan silang berikut:

1. Kuantitas PO dibandingkan kuantitas shipment.
2. Kuantitas shipment dibandingkan packing list.
3. Packing list dibandingkan Bill of Lading atau Airway Bill.
4. Invoice dibandingkan PO untuk harga dan kuantitas.
5. Invoice dan freight dibandingkan nilai pabean.
6. HS code dan negara asal dibandingkan deklarasi bea cukai.
7. Kuantitas shipment dibandingkan Goods Receipt.
8. Estimasi biaya dibandingkan biaya aktual.
9. Total biaya dialokasikan ke landed cost item.
10. Status shipment dibandingkan event carrier, kepabeanan, dan penerimaan.

Selisih menghasilkan exception dengan kategori, tingkat dampak, pemilik tindak lanjut, batas waktu, bukti, dan status penyelesaian.

### Audit dan Retensi

Audit trail minimum memuat:

- Entitas dan ID data.
- Aksi `CREATE`, `UPDATE`, `APPROVE`, `REJECT`, `CANCEL`, `POST`, `REVERSE`, `UPLOAD`, atau `DOWNLOAD`.
- Nilai sebelum dan sesudah perubahan.
- Pengguna atau sistem sumber.
- Waktu dan zona waktu.
- Alamat IP atau identitas integrasi.
- Alasan perubahan.
- Referensi persetujuan.

Masa retensi mengikuti aturan kepabeanan, perpajakan, keuangan, dan kebijakan perusahaan pada setiap negara. Data yang masih terkait audit, sengketa, atau proses hukum tidak boleh dimusnahkan.

## Notifikasi, Dashboard, dan Laporan

### Tujuan

Fitur menyediakan visibilitas operasional sejak Purchase Order (PO) dibuat sampai barang masuk gudang. Sistem harus:

- Memberi peringatan sebelum atau saat SLA terlewati.
- Menampilkan posisi dan status shipment terkini.
- Menjelaskan penyebab keterlambatan dan pihak penanggung jawab.
- Memantau proses kepabeanan, biaya, lead time, supplier, dan forwarder.
- Menyediakan laporan audit dan evaluasi kinerja.
- Mencegah notifikasi berulang untuk kejadian sama.

### Prinsip Notifikasi

- Notifikasi berbasis event dan perubahan status, bukan polling oleh pengguna.
- Waktu SLA memakai kalender kerja, hari libur, zona waktu lokasi, dan cut-off operasional yang dikonfigurasi.
- Timestamp sumber dipertahankan; tampilan mengikuti zona waktu pengguna.
- Setiap notifikasi memuat nomor PO, shipment, kontainer atau airway bill, status, waktu kejadian, SLA, dampak, pemilik tindakan, dan tautan detail.
- Event kritis tidak boleh bergantung pada email saja.
- Perubahan status mundur, pembatalan, atau koreksi data dicatat sebagai event baru. Riwayat lama tidak ditimpa.
- Pengguna hanya menerima data sesuai hak akses perusahaan, lokasi, fungsi, dan shipment.

### Tingkat Prioritas

| Prioritas      | Definisi                                                                               | Contoh                                                        | Target Respons |
| -------------- | -------------------------------------------------------------------------------------- | ------------------------------------------------------------- | -------------- |
| P1 — Kritis    | Risiko penghentian shipment, denda besar, kehilangan barang, atau pelanggaran regulasi | Customs hold, dokumen ditolak, barang hilang, demurrage aktif | 30 menit       |
| P2 — Tinggi    | Milestone terlewati atau keterlambatan berpotensi mengganggu operasi                   | ETD/ETA terlambat, clearance melewati SLA, delivery gagal     | 4 jam kerja    |
| P3 — Sedang    | Tindakan diperlukan tetapi belum menghambat alur                                       | Dokumen belum lengkap, booking belum dikonfirmasi             | 1 hari kerja   |
| P4 — Informasi | Perubahan normal tanpa tindakan mendesak                                               | Vessel departed, customs released, barang diterima            | Tidak wajib    |

Target respons berarti penerima mengakui dan menetapkan tindak lanjut, bukan menyelesaikan masalah.

### Event, SLA, dan Penerima

| Tahap     | Event atau Kondisi                                |                                                             SLA Pemicu | Prioritas | Penerima Utama                         | Eskalasi                                         |
| --------- | ------------------------------------------------- | ---------------------------------------------------------------------: | --------- | -------------------------------------- | ------------------------------------------------ |
| PO        | PO disetujui                                      |                                                               Langsung | P4        | Buyer, supplier                        | Tidak ada                                        |
| PO        | Supplier belum mengonfirmasi PO                   |                                       2 hari kerja setelah persetujuan | P3        | Supplier, buyer                        | Procurement manager setelah 1 hari kerja         |
| PO        | Tanggal kesiapan barang berisiko terlambat        |                                               Prediksi melewati target | P2        | Buyer, supplier, planner               | Procurement manager                              |
| Dokumen   | Dokumen wajib belum lengkap                       |                                                 3 hari sebelum cut-off | P3        | Supplier, buyer, forwarder             | 1 hari sebelum cut-off                           |
| Dokumen   | Dokumen tidak valid atau ditolak                  |                                                               Langsung | P2        | Pengunggah, buyer, customs team        | Manager fungsi setelah 4 jam kerja               |
| Booking   | Booking belum dikonfirmasi                        |                                        2 hari kerja setelah permintaan | P3        | Forwarder, logistics officer           | Logistics manager                                |
| Booking   | Booking dibatalkan atau rolled over               |                                                               Langsung | P2        | Logistics, buyer, supplier             | Logistics manager                                |
| Origin    | Barang belum pickup                               |                                           1 hari sebelum jadwal pickup | P3        | Supplier, forwarder                    | Buyer dan logistics officer                      |
| Origin    | Pickup gagal                                      |                                                               Langsung | P2        | Supplier, forwarder, logistics officer | Logistics manager                                |
| Departure | Shipment belum berangkat                          | Melewati ETD lebih dari 6 jam untuk udara atau 24 jam untuk laut/darat | P2        | Logistics, buyer, planner              | Logistics manager                                |
| Transit   | ETA berubah melewati toleransi                    |    Perubahan lebih dari 6 jam untuk udara atau 24 jam untuk laut/darat | P2        | Logistics, warehouse, planner          | Supply chain manager bila berdampak ke stok      |
| Transit   | Tidak ada pembaruan tracking                      |                        12 jam untuk udara atau 48 jam untuk laut/darat | P3        | Forwarder, logistics officer           | Logistics manager setelah satu interval          |
| Transit   | Transshipment atau rute berubah                   |                                                               Langsung | P3        | Logistics, buyer                       | P2 bila ETA melewati target                      |
| Arrival   | Shipment tiba                                     |                                                               Langsung | P4        | Logistics, customs team, warehouse     | Tidak ada                                        |
| Customs   | Dokumen customs belum diajukan                    |                     1 hari kerja sebelum ETA atau sesuai aturan negara | P2        | Customs team, broker                   | Customs manager                                  |
| Customs   | Customs declaration ditolak                       |                                                               Langsung | P1        | Customs team, broker, compliance       | Head of logistics dan compliance manager         |
| Customs   | Pemeriksaan fisik ditetapkan                      |                                                               Langsung | P2        | Customs team, broker, logistics        | Customs manager                                  |
| Customs   | Shipment terkena hold                             |                                                               Langsung | P1        | Customs, compliance, logistics         | Head of logistics setelah 30 menit               |
| Customs   | Clearance belum selesai                           |                               Melewati SLA negara, pelabuhan, dan moda | P2        | Customs team, broker                   | Customs manager; P1 saat biaya penumpukan aktif  |
| Customs   | Customs released                                  |                                                               Langsung | P4        | Logistics, warehouse, transporter      | Tidak ada                                        |
| Biaya     | Free time hampir habis                            |                                            48 dan 24 jam sebelum batas | P2        | Logistics, customs, forwarder          | Logistics manager pada 24 jam                    |
| Biaya     | Demurrage, detention, atau storage mulai berjalan |                                                               Langsung | P1        | Logistics, finance, customs            | Head of logistics dan finance manager            |
| Biaya     | Estimasi biaya melebihi anggaran                  |                              Lebih dari ambang nominal atau persentase | P2        | Logistics, finance, buyer              | Budget owner                                     |
| Delivery  | Delivery order belum terbit                       |                                1 hari kerja sebelum jadwal pengambilan | P2        | Forwarder, logistics, customs          | Logistics manager                                |
| Delivery  | Kendaraan belum ditugaskan                        |                                                  12 jam sebelum jadwal | P3        | Transporter, logistics                 | Logistics manager                                |
| Delivery  | Pengiriman ke gudang terlambat                    |                    Melewati jadwal lebih dari 2 jam atau ambang lokasi | P2        | Transporter, warehouse, logistics      | Logistics manager                                |
| Receiving | Barang tiba di gudang                             |                                                               Langsung | P4        | Warehouse, logistics, buyer            | Tidak ada                                        |
| Receiving | Penerimaan belum diproses                         |                                         4 jam kerja setelah kedatangan | P3        | Warehouse                              | Warehouse supervisor                             |
| Receiving | Selisih jumlah atau kerusakan                     |                                              Langsung setelah inspeksi | P2        | Warehouse, buyer, supplier, insurance  | P1 bila barang kritis atau nilai melebihi ambang |
| Receiving | Goods receipt selesai                             |                                                               Langsung | P4        | Buyer, finance, logistics              | Tidak ada                                        |
| Sistem    | Integrasi carrier, customs, atau ERP gagal        |          3 kegagalan berturut-turut atau data melewati batas kesegaran | P1/P2     | Support, system owner                  | Incident manager sesuai SLA sistem               |

Nilai SLA awal menjadi konfigurasi per negara, pelabuhan, moda, incoterm, supplier, dan jenis barang. Perubahan konfigurasi memerlukan jejak audit.

### Kanal Notifikasi

| Kanal                      | Penggunaan                                                    |
| -------------------------- | ------------------------------------------------------------- |
| In-app notification        | Semua P1–P4; pusat notifikasi dan tugas                       |
| Email                      | P1–P3, ringkasan harian, laporan terjadwal                    |
| Microsoft Teams atau Slack | P1–P2 untuk tim operasional                                   |
| SMS atau WhatsApp Business | P1 dan P2 tertentu yang memerlukan tindakan di luar jam kerja |
| Webhook/API                | Integrasi ERP, WMS, TMS, ticketing, dan incident management   |
| Dashboard alert banner     | Insiden aktif, gangguan integrasi, atau shipment kritis       |

Preferensi pengguna berlaku untuk P3–P4. Kanal wajib P1 tidak dapat dimatikan oleh pengguna. SMS atau WhatsApp hanya dipakai bila dasar persetujuan dan kebijakan privasi terpenuhi.

### Frekuensi, Deduplikasi, dan Penggabungan

- Event normal dikirim sekali saat transisi status berhasil disimpan.
- Pengingat SLA dikirim pada ambang yang dikonfigurasi, misalnya 48 jam, 24 jam, 4 jam, dan saat terlewati.
- P1 diulang setiap 30 menit sampai diakui. P2 diulang setiap 4 jam kerja. P3 dirangkum harian.
- Notifikasi selesai saat kondisi pulih, shipment ditutup, pengecualian disetujui, atau tindakan dinyatakan selesai.
- Notifikasi identik dideduplikasi memakai kunci:
  `tenant_id + shipment_id + event_type + milestone + severity + condition_version`.
- Event dari beberapa sumber digabung bila shipment, milestone, status, dan jendela waktu sama.
- Perubahan ETA kecil di bawah toleransi tidak mengirim notifikasi baru.
- Peningkatan tingkat prioritas membuat notifikasi baru dan menutup notifikasi lama sebagai `superseded`.
- Satu email ringkasan dapat menggabungkan banyak P3/P4. P1 tidak boleh masuk ringkasan saja.
- Koreksi event tetap terlihat di riwayat dengan label `corrected` atau `cancelled`.

### Pengakuan dan Eskalasi

1. Penerima membuka notifikasi dan memilih `Acknowledge`.
2. Penerima menetapkan pemilik tindakan, target selesai, dan catatan.
3. Sistem menghentikan pengulangan kepada penerima awal, tetapi tetap memantau target penyelesaian.
4. Jika belum diakui sesuai target respons, sistem mengeskalasi ke atasan atau peran berikutnya.
5. Jika target penyelesaian terlewati, sistem menaikkan prioritas sesuai aturan.
6. Saat kondisi pulih, sistem mengirim notifikasi resolusi dan mencatat waktu penyelesaian.

Eskalasi mengikuti matriks organisasi, jam kerja, jadwal on-call, lokasi, dan jenis shipment. Kegagalan pengiriman kanal utama memicu kanal cadangan.

### Pusat Notifikasi

Pusat notifikasi menampilkan:

- Prioritas dan status: baru, diakui, ditugaskan, selesai, dibatalkan.
- Shipment, PO, supplier, forwarder, lokasi, dan milestone terkait.
- Umur notifikasi dan sisa waktu SLA.
- Pemilik tindakan dan pihak yang dieskalasi.
- Bukti event, sumber data, serta waktu terakhir diperbarui.
- Filter prioritas, tahap, negara, moda, organisasi, dan pemilik.
- Aksi massal terbatas untuk pengakuan atau penugasan. P1 harus ditinjau satu per satu.
- Tautan ke timeline shipment, dokumen, biaya, dan audit trail.

### Dashboard Operasional Utama

#### Ringkasan Eksekutif

Kartu KPI:

- Total shipment aktif.
- Nilai barang dalam perjalanan.
- Shipment tepat waktu, berisiko, terlambat, dan tertahan.
- Shipment dalam customs clearance.
- Biaya aktual dibanding anggaran.
- Demurrage, detention, storage, dan denda.
- Rata-rata lead time dan perubahan terhadap periode sebelumnya.
- On-time delivery supplier dan forwarder.
- Jumlah alert P1/P2 terbuka.

Filter global:

- Rentang waktu.
- Legal entity atau business unit.
- Negara asal dan tujuan.
- Pelabuhan atau bandara.
- Moda transportasi.
- Incoterm.
- Supplier.
- Forwarder atau carrier.
- Kategori barang.
- Pemilik shipment.
- Status dan tingkat risiko.

Setiap KPI mendukung drill-down sampai shipment, PO, milestone, dan event sumber.

#### Dashboard Posisi Shipment

Tampilan peta dan daftar harus menyediakan:

- Posisi terakhir, waktu posisi, dan sumber data.
- Origin, destination, port of loading, port of discharge, dan lokasi transit.
- Nomor kontainer, vessel/voyage, flight, kendaraan, BL, AWB, atau tracking number.
- Status milestone terakhir dan milestone berikutnya.
- ETA terakhir, ETA awal, confidence score, dan waktu pembaruan.
- Warna risiko: hijau tepat waktu, kuning berisiko, merah terlambat, abu-abu data tidak segar.
- Cluster lokasi untuk volume besar.
- Timeline per shipment dari PO sampai goods receipt.
- Penanda bahwa posisi merupakan hasil carrier, AIS, GPS, EDI, input manual, atau estimasi.

Data posisi tanpa pembaruan melewati ambang harus diberi label `stale`. Sistem tidak boleh menampilkan estimasi sebagai posisi aktual.

#### Dashboard ETA dan Keterlambatan

Metrik dan visual:

- Perbandingan ETA awal, ETA terkini, target delivery, dan actual arrival.
- Distribusi keterlambatan dalam kelompok: `< 1 hari`, `1–3 hari`, `4–7 hari`, `> 7 hari`.
- Shipment berisiko terlambat berdasarkan prediksi.
- Penyebab keterlambatan: supplier readiness, booking, carrier, port congestion, transshipment, customs, transporter, warehouse, cuaca, atau data tidak tersedia.
- Dampak ke stok, produksi, penjualan, dan biaya bila data tersedia.
- Tren keterlambatan per rute, supplier, forwarder, carrier, dan moda.
- Daftar shipment yang memerlukan tindakan, diurutkan berdasarkan dampak dan sisa SLA.

Rumus:

```text
ETA Variance = ETA Terkini - ETA Awal
Delivery Delay = Actual Delivery - Target Delivery
On-Time Delivery = Actual Delivery <= Target Delivery + Toleransi
```

#### Dashboard Customs Clearance

Tampilan:

- Shipment sebelum pengajuan, diajukan, diperiksa, hold, ditolak, released, dan selesai.
- Umur setiap shipment pada tahap customs.
- Waktu dari arrival sampai declaration, declaration sampai release, dan arrival sampai release.
- Dokumen kurang, ditolak, atau mendekati kedaluwarsa.
- Jalur pemeriksaan dan hasil pemeriksaan bila diizinkan.
- Broker, negara, kantor customs, jenis barang, HS code, dan import license.
- Shipment mendekati batas free time.
- Customs hold aktif beserta alasan, pemilik tindakan, dan target resolusi.

Rumus:

```text
Customs Clearance Time = Customs Release Time - Customs Submission Time
Arrival-to-Release Time = Customs Release Time - Actual Arrival Time
Customs SLA Compliance = Shipment Selesai dalam SLA / Shipment Customs Selesai
```

Data sensitif kepabeanan mengikuti pembatasan peran dan negara.

#### Dashboard Biaya

Kategori biaya:

- Freight.
- Insurance.
- Duty dan tax.
- Brokerage.
- Port dan terminal handling.
- Inland transport.
- Storage.
- Demurrage dan detention.
- Inspection.
- Bank dan administrasi.
- Biaya lain dengan kode alasan.

Tampilan:

- Anggaran, committed cost, accrual, invoice, dan biaya aktual.
- Selisih nominal dan persentase terhadap anggaran.
- Biaya per shipment, PO, unit, berat, volume, rute, dan supplier.
- Biaya pengecualian yang dapat dihindari.
- Invoice belum cocok atau melebihi toleransi.
- Tren biaya per periode dan komponen.
- Mata uang transaksi dan mata uang pelaporan.

Rumus:

```text
Cost Variance = Actual Cost - Budget Cost
Cost Variance % = (Actual Cost - Budget Cost) / Budget Cost × 100%
Landed Cost = Nilai Barang + Freight + Insurance + Duty + Tax + Handling + Biaya Terkait
Avoidable Cost = Demurrage + Detention + Storage + Denda yang Ditandai Dapat Dihindari
```

Konversi mata uang memakai kurs dan tanggal kurs tersimpan. Laporan harus menampilkan sumber kurs.

#### Dashboard Lead Time

Lead time dipecah menjadi:

1. PO approval sampai supplier confirmation.
2. Supplier confirmation sampai cargo ready.
3. Cargo ready sampai pickup.
4. Pickup sampai departure.
5. Departure sampai arrival.
6. Arrival sampai customs release.
7. Customs release sampai warehouse arrival.
8. Warehouse arrival sampai goods receipt.
9. Total PO approval sampai goods receipt.

Tampilan:

- Median, rata-rata, persentil ke-75, dan persentil ke-90.
- Target dibanding aktual.
- Tren mingguan dan bulanan.
- Breakdown berdasarkan supplier, forwarder, rute, negara, moda, dan kategori barang.
- Bottleneck dengan kontribusi waktu terbesar.
- Shipment ekstrem yang dikeluarkan atau disertakan dalam perhitungan.

Median menjadi indikator utama karena lebih tahan terhadap outlier. Rata-rata tetap tersedia untuk analisis biaya dan kapasitas.

#### Dashboard Supplier dan Forwarder

KPI supplier:

- PO confirmation on-time.
- Cargo ready on-time.
- Kelengkapan dan ketepatan dokumen.
- Persentase shipment tanpa selisih jumlah atau kerusakan.
- Rata-rata keterlambatan yang menjadi tanggung jawab supplier.
- Waktu respons dan penyelesaian alert.
- Jumlah shipment dan nilai barang sebagai konteks sampel.

KPI forwarder atau carrier:

- Booking confirmation on-time.
- Pickup on-time.
- Departure dan arrival on-time.
- Akurasi ETA.
- Frekuensi pembaruan tracking.
- Customs clearance SLA bila layanan mencakup brokerage.
- Klaim, kerusakan, dan kehilangan.
- Biaya aktual dibanding quotation.
- Demurrage, detention, dan storage yang dapat diatribusikan.
- Waktu respons dan penyelesaian insiden.

Rumus minimum:

```text
On-Time Rate = Jumlah Milestone Tepat Waktu / Jumlah Milestone yang Memenuhi Syarat
ETA Accuracy = |Actual Arrival - ETA pada Titik Pengukuran|
Document Accuracy = Dokumen Diterima Tanpa Koreksi / Total Dokumen
Exception Rate = Shipment dengan Pengecualian / Total Shipment
```

Scorecard harus menampilkan ukuran sampel. Peringkat tidak diterbitkan bila sampel di bawah ambang konfigurasi. Bobot KPI harus terdokumentasi dan memiliki versi efektif.

### Laporan

| Laporan                   | Isi                                               | Frekuensi         | Format               | Penerima                |
| ------------------------- | ------------------------------------------------- | ----------------- | -------------------- | ----------------------- |
| Shipment aktif            | Status, posisi, ETA, milestone berikutnya, risiko | Harian            | Dashboard, XLSX, CSV | Logistics, planning     |
| Shipment terlambat        | Durasi, penyebab, dampak, pemilik tindakan        | Harian            | Dashboard, XLSX      | Operations manager      |
| Customs aging             | Umur tahap, hold, dokumen kurang, free time       | Harian            | Dashboard, XLSX      | Customs, compliance     |
| Biaya dan landed cost     | Anggaran, aktual, accrual, variance               | Mingguan/bulanan  | XLSX, PDF            | Finance, procurement    |
| Demurrage dan detention   | Free time, hari biaya, penyebab, nilai            | Harian/mingguan   | XLSX                 | Logistics, finance      |
| Lead time                 | Durasi tiap tahap dan bottleneck                  | Bulanan           | Dashboard, PDF       | Supply chain management |
| Kinerja supplier          | KPI, tren, shipment bermasalah                    | Bulanan/kuartalan | PDF, XLSX            | Procurement             |
| Kinerja forwarder/carrier | SLA, ETA, biaya, exception                        | Bulanan/kuartalan | PDF, XLSX            | Logistics procurement   |
| Dokumen dan kepatuhan     | Kelengkapan, kedaluwarsa, penolakan               | Mingguan/bulanan  | XLSX, PDF            | Compliance              |
| Goods receipt variance    | Selisih jumlah, kerusakan, klaim                  | Mingguan          | XLSX                 | Warehouse, buyer        |
| Audit event               | Perubahan status, pengguna, sumber, waktu         | Sesuai permintaan | CSV                  | Auditor, compliance     |

Laporan terjadwal harus mendukung zona waktu, filter tersimpan, daftar penerima, masa berlaku, dan enkripsi lampiran atau tautan unduh terbatas.

### Definisi Data dan Kualitas

- Semua KPI memakai definisi tunggal dalam katalog metrik.
- Timestamp wajib menyimpan waktu UTC dan zona waktu sumber.
- Aktual berasal dari event terverifikasi. Estimasi tidak menggantikan aktual.
- Data manual memuat pengguna, alasan, waktu, dan bukti.
- Setiap dashboard menampilkan waktu pembaruan terakhir dan sumber data.
- Data terlambat, hilang, duplikat, atau tidak konsisten ditandai.
- Rekonsiliasi dilakukan terhadap ERP, WMS, TMS, carrier, broker, dan customs.
- Perubahan definisi KPI memakai versi dan tanggal efektif agar laporan historis dapat direproduksi.

Target kesegaran data:

| Sumber               |                               Target Kesegaran |
| -------------------- | ---------------------------------------------: |
| GPS atau carrier API |                                    15–60 menit |
| EDI milestone        |                      15 menit setelah diterima |
| Customs atau broker  |                      30 menit setelah diterima |
| ERP/WMS              |                                       15 menit |
| Input manual         |                      Langsung setelah disimpan |
| Agregasi dashboard   | Maksimal 15 menit setelah data sumber tersedia |

### Hak Akses dan Audit

- Pengguna hanya melihat shipment dan biaya dalam cakupan organisasinya.
- Nilai barang, biaya, duty, tax, dan data kepabeanan dapat dibatasi per peran.
- Ekspor laporan mengikuti hak akses yang sama dengan dashboard.
- Tautan laporan memiliki masa berlaku dan tidak boleh dapat diteruskan tanpa autentikasi.
- Semua pengakuan alert, perubahan pemilik, koreksi data, unduhan, dan perubahan konfigurasi dicatat.
- Audit trail menyimpan nilai sebelum dan sesudah, pelaku, waktu, sumber, serta alasan.

### Kriteria Penerimaan

- Event status menghasilkan notifikasi sesuai aturan maksimal 1 menit setelah event tersimpan.
- Event identik tidak menghasilkan notifikasi ganda dalam jendela deduplikasi.
- Eskalasi berjalan saat notifikasi belum diakui atau tindakan melewati target.
- Pengguna dapat menelusuri KPI dashboard sampai event dan data sumber.
- Posisi aktual, estimasi, dan data kedaluwarsa tampil dengan label berbeda.
- Perhitungan ETA, keterlambatan, clearance, biaya, dan lead time mengikuti definisi terdokumentasi.
- Filter dashboard konsisten saat drill-down dan ekspor.
- Laporan terjadwal memakai zona waktu serta hak akses penerima.
- Koreksi data tidak menghapus histori.
- Dashboard operasional memenuhi target pemuatan 3 detik untuk tampilan ringkasan pada beban normal.
- Ekspor besar diproses asinkron, memiliki status pekerjaan, dan menghasilkan tautan unduh terbatas.
- Gangguan integrasi memunculkan indikator kualitas data agar pengguna tidak menganggap data lama sebagai kondisi terkini.

## Arsitektur Sistem

### Prinsip Arsitektur

- **Monolit modular untuk MVP**: satu backend, satu deployment, batas modul jelas.
- **Relational database sebagai sumber data utama**: konsistensi status PO, pengiriman, kepabeanan, penerimaan, dan stok.
- **Object storage untuk dokumen**: invoice, packing list, Bill of Lading/Air Waybill, PEB, PIB, sertifikat, foto, dan bukti penerimaan.
- **Proses asinkron untuk pekerjaan tertunda**: notifikasi, sinkronisasi eksternal, pembuatan laporan, dan pemrosesan dokumen.
- **Audit trail append-only**: perubahan data penting dapat ditelusuri.
- **API-first**: web, mobile, dan integrasi memakai kontrak API sama.
- **Layanan terpisah hanya saat beban terbukti**: ekstraksi berdasarkan metrik kapasitas, kegagalan, atau kebutuhan deployment independen.

### Diagram Konteks

```mermaid
flowchart LR
    Web[Web Client]
    Mobile[Mobile Client]
    API[Backend API<br/>Monolit Modular]
    DB[(Database Relasional)]
    Storage[(Object Storage)]
    Scheduler[Scheduler dan Job Worker]
    Notification[Notification Service]
    Audit[(Audit Log)]
    Customs[Bea Cukai / INSW]
    Carrier[Carrier / Freight Forwarder]
    ERP[ERP / WMS / Finance]
    Identity[Identity Provider]
    Email[Email / SMS / Push Provider]

    Web -->|HTTPS / JSON| API
    Mobile -->|HTTPS / JSON| API

    API --> DB
    API --> Storage
    API --> Audit
    API --> Identity
    API --> Customs
    API --> Carrier
    API --> ERP
    API --> Scheduler

    Scheduler --> DB
    Scheduler --> Storage
    Scheduler --> Notification
    Scheduler --> Customs
    Scheduler --> Carrier
    Scheduler --> ERP

    Notification --> Email
```

### Topologi MVP

```mermaid
flowchart TB
    Client[Web dan Mobile Client]
    LB[Load Balancer / Reverse Proxy]

    subgraph App[Application Runtime]
        API1[Backend API Instance]
        Worker[Scheduler dan Job Worker]
    end

    DB[(Managed Relational Database)]
    Obj[(Object Storage)]
    Queue[(Database-backed Job Queue)]
    Obs[Logs, Metrics, Traces]
    External[External Systems]

    Client -->|HTTPS| LB
    LB --> API1
    API1 --> DB
    API1 --> Obj
    API1 --> Queue
    API1 --> External
    Worker --> Queue
    Worker --> DB
    Worker --> Obj
    Worker --> External
    API1 --> Obs
    Worker --> Obs
```

MVP memakai backend dan worker dari basis kode sama. Proses API dan worker dapat dijalankan terpisah agar pekerjaan latar tidak menghambat request pengguna. Job queue berbasis database cukup untuk volume awal; message broker ditambah hanya saat throughput atau pola retry tidak lagi memadai.

### Komponen Utama

#### 1. Web Client

Antarmuka utama untuk tim procurement, ekspor-impor, kepabeanan, logistik, finance, dan gudang.

Fungsi:

- Membuat dan memperbarui Purchase Order.
- Mengelola shipment dan milestone.
- Mengunggah serta meninjau dokumen.
- Memantau proses kepabeanan.
- Mencatat penerimaan dan putaway gudang.
- Menampilkan dashboard, exception, SLA, dan laporan.
- Mengelola master data dan hak akses.
- Menampilkan riwayat perubahan.

Implementasi:

- Responsive web application.
- Akses API melalui HTTPS.
- Validasi sisi client untuk pengalaman pengguna; backend tetap otoritatif.
- Direct upload ke object storage memakai pre-signed URL.
- Cache data non-sensitif berumur pendek.
- Dukungan aksesibilitas keyboard, label formulir, kontras, dan pesan error terstruktur.

#### 2. Mobile Client

Antarmuka lapangan untuk petugas gudang, surveyor, dan penerima barang.

Fungsi:

- Memindai barcode atau QR code.
- Melihat detail shipment dan item.
- Mencatat jumlah diterima, rusak, kurang, atau lebih.
- Mengambil foto kondisi barang.
- Mengonfirmasi penerimaan dan lokasi penyimpanan.
- Menyimpan draft saat koneksi tidak stabil.

Mobile client dapat berupa Progressive Web App untuk MVP. Aplikasi native ditambahkan bila akses perangkat, performa pemindaian, atau kebutuhan offline tidak terpenuhi.

#### 3. Backend API

Backend API menjadi pusat aturan bisnis, otorisasi, validasi, orkestrasi proses, dan integrasi.

Tanggung jawab:

- Menyediakan REST API berversi, misalnya `/api/v1`.
- Mengautentikasi pengguna dan service account.
- Menegakkan Role-Based Access Control dan pembatasan organisasi.
- Menjalankan state transition sesuai workflow.
- Menjaga idempotensi operasi penting.
- Menghasilkan event domain internal.
- Menulis audit log.
- Membuat job asinkron.
- Menyediakan webhook endpoint.
- Menghasilkan pre-signed URL untuk dokumen.
- Menyediakan health check dan readiness check.

API mengembalikan error terstruktur:

```json
{
  "code": "INVALID_STATE_TRANSITION",
  "message": "Shipment tidak dapat diterima sebelum customs clearance selesai.",
  "details": {
    "shipmentId": "SHP-2025-000123",
    "currentStatus": "CUSTOMS_REVIEW"
  },
  "requestId": "req_01J..."
}
```

#### 4. Database Relasional

Database relasional menyimpan data transaksional dan menjadi sumber kebenaran sistem.

Entitas inti:

- `organizations`
- `users`
- `roles`
- `user_roles`
- `suppliers`
- `customers`
- `purchase_orders`
- `purchase_order_items`
- `shipments`
- `shipment_items`
- `containers`
- `packages`
- `milestones`
- `customs_declarations`
- `customs_events`
- `receipts`
- `receipt_items`
- `warehouse_movements`
- `documents`
- `notifications`
- `integration_messages`
- `jobs`
- `audit_events`

Aturan desain:

- Primary key internal memakai UUID atau ID terurut yang aman.
- Nomor bisnis seperti PO, shipment, dan receipt memiliki unique constraint per organisasi.
- Foreign key menjaga integritas referensial.
- Check constraint menjaga nilai kuantitas dan status.
- Optimistic locking memakai kolom `version` untuk perubahan bersamaan.
- Timestamp disimpan dalam UTC; zona waktu pengguna diterapkan saat presentasi.
- Data uang menyimpan nilai desimal dan kode mata uang.
- Data kuantitas menyimpan nilai desimal dan unit pengukuran.
- Soft delete hanya untuk data referensi yang perlu dipulihkan; transaksi bisnis tidak dihapus.
- Index mengikuti pola pencarian nyata, bukan dugaan.
- Migrasi skema dijalankan terkontrol dan dapat dipantau.

Contoh konsistensi:

- Jumlah diterima tidak boleh negatif.
- Shipment item harus merujuk item PO valid.
- Status clearance hanya berubah melalui aturan workflow.
- Nomor dokumen kepabeanan unik sesuai jenis dan organisasi.
- Satu idempotency key hanya menghasilkan satu operasi bisnis.

#### 5. Object Storage Dokumen

Object storage menyimpan file biner. Database hanya menyimpan metadata dan referensi object key.

Jenis dokumen:

- Purchase Order.
- Commercial invoice.
- Packing list.
- Bill of Lading atau Air Waybill.
- PIB, PEB, dan dokumen pendukung.
- Certificate of Origin.
- Insurance certificate.
- Delivery Order.
- Surat jalan.
- Bukti penerimaan.
- Foto kerusakan.
- Laporan inspeksi.

Kontrol:

- Bucket tidak publik.
- Upload dan download memakai pre-signed URL berumur pendek.
- Object key tidak memakai nama file pengguna sebagai identitas utama.
- Metadata mencatat hash, ukuran, MIME type, pemilik, klasifikasi, dan versi.
- File diverifikasi berdasarkan ukuran, MIME type, dan signature.
- Pemindaian malware dijalankan sebelum file tersedia bagi pengguna lain.
- Enkripsi at rest dan TLS saat transfer.
- Versioning dan retention policy mengikuti kebijakan perusahaan.
- Penghapusan mengikuti legal hold dan masa retensi.

Alur upload:

1. Client meminta sesi upload kepada backend.
2. Backend memvalidasi izin, tipe dokumen, ukuran, dan relasi bisnis.
3. Backend membuat record dokumen berstatus `PENDING_UPLOAD`.
4. Client mengunggah file melalui pre-signed URL.
5. Client atau storage event memberi tahu backend bahwa upload selesai.
6. Worker memverifikasi hash dan menjalankan pemindaian malware.
7. Dokumen berubah menjadi `AVAILABLE` atau `QUARANTINED`.
8. Audit event dicatat.

#### 6. Scheduler dan Job Worker

Scheduler menangani pekerjaan berbasis waktu. Worker menangani pekerjaan asinkron dan retry.

Jenis job:

- Pengingat ETA, ETD, cutoff, free time, dan SLA.
- Penarikan status carrier.
- Sinkronisasi status kepabeanan.
- Pengiriman notifikasi.
- Rekonsiliasi data ERP atau WMS.
- Pemrosesan dokumen.
- Pembuatan laporan.
- Pembersihan upload kedaluwarsa.
- Retry integrasi gagal.
- Eskalasi shipment tanpa pembaruan.

Syarat eksekusi:

- Job memiliki status, jumlah percobaan, waktu eksekusi berikutnya, dan pesan error terakhir.
- Handler idempotent.
- Retry memakai exponential backoff dan jitter.
- Error permanen masuk dead-letter state untuk investigasi.
- Satu job tidak diproses ganda melalui locking atau atomic claim.
- Timeout diterapkan per job.
- Job panjang tidak berjalan dalam request HTTP.

#### 7. Notification Service

Notification service mengubah event bisnis menjadi pesan melalui kanal yang sesuai.

Kanal:

- In-app notification.
- Email.
- SMS untuk kejadian kritis.
- Push notification bila mobile native tersedia.
- Webhook untuk sistem pelanggan.

Contoh pemicu:

- PO disetujui.
- Shipment berangkat atau terlambat.
- Dokumen wajib belum lengkap.
- Customs hold atau clearance selesai.
- ETA berubah.
- Barang diterima dengan selisih.
- Free time mendekati batas.
- Integrasi gagal berulang.

Kontrol:

- Template berversi.
- Preferensi kanal per pengguna.
- Deduplication key mencegah pesan ganda.
- Rate limit per penerima dan kanal.
- Status pengiriman serta kegagalan disimpan.
- Data sensitif tidak dimasukkan ke SMS atau push.
- Tautan pesan mengarah ke aplikasi dan tetap memerlukan autentikasi.

Untuk MVP, notification service berupa modul dan worker dalam monolit. Ekstraksi menjadi layanan terpisah hanya saat volume pengiriman, variasi kanal, atau kebutuhan deployment independen meningkat.

#### 8. Audit Log

Audit log merekam tindakan penting secara append-only.

Data minimum:

- `event_id`
- `occurred_at`
- `actor_type`
- `actor_id`
- `organization_id`
- `action`
- `entity_type`
- `entity_id`
- `before`
- `after`
- `source`
- `request_id`
- `ip_address`
- `user_agent`
- `reason`

Peristiwa wajib diaudit:

- Login dan kegagalan login penting.
- Perubahan role atau izin.
- Pembuatan dan perubahan PO.
- Perubahan milestone atau status shipment.
- Perubahan data kepabeanan.
- Upload, unduh, dan penghapusan dokumen sensitif.
- Penerimaan dan koreksi kuantitas.
- Override workflow.
- Perubahan konfigurasi integrasi.
- Ekspor data.

Audit log tidak dapat diedit melalui API aplikasi. Data sensitif seperti password, token, secret, dan isi file tidak dicatat. Akses audit dibatasi dan diaudit kembali.

#### 9. Integrasi Eksternal

Target integrasi:

- Bea Cukai atau Indonesia National Single Window.
- Carrier, airline, shipping line, dan freight forwarder.
- ERP.
- Warehouse Management System.
- Finance atau accounting system.
- Identity provider.
- Email, SMS, dan push provider.
- Sistem master data perusahaan.

Pola integrasi:

- REST atau SOAP sesuai kemampuan penyedia.
- Webhook untuk pembaruan real-time.
- Polling terjadwal bila webhook tidak tersedia.
- File exchange melalui SFTP bila API tidak tersedia.
- CSV hanya sebagai fallback terkontrol.
- Adapter per penyedia menjaga model domain tetap stabil.

Setiap pesan integrasi menyimpan:

- Penyedia.
- Operasi.
- Correlation ID.
- Idempotency key.
- Request metadata.
- Response metadata.
- Status.
- Jumlah percobaan.
- Waktu percobaan berikutnya.
- Error terakhir.

Secret integrasi disimpan di secret manager, bukan database biasa atau source code. Signature webhook diverifikasi. Timestamp dan replay window diperiksa. Payload eksternal dianggap tidak tepercaya dan selalu divalidasi.

### Modul Monolit

```text
backend/
├── identity
├── master-data
├── procurement
├── shipment
├── customs
├── document
├── receiving
├── warehouse
├── notification
├── integration
├── reporting
├── audit
└── shared
```

Batas modul:

| Modul        | Tanggung Jawab                                                  |
| ------------ | --------------------------------------------------------------- |
| Identity     | Pengguna, organisasi, autentikasi, role, izin                   |
| Master Data  | Supplier, customer, lokasi, pelabuhan, unit, mata uang          |
| Procurement  | PO, item PO, persetujuan                                        |
| Shipment     | Shipment, container, package, milestone, ETA/ETD                |
| Customs      | Deklarasi, dokumen, pemeriksaan, hold, clearance                |
| Document     | Metadata, upload, versi, akses dokumen                          |
| Receiving    | Penerimaan, selisih, kerusakan, bukti                           |
| Warehouse    | Putaway dan serah-terima ke WMS                                 |
| Notification | Template, preferensi, delivery status                           |
| Integration  | Adapter, webhook, polling, retry, rekonsiliasi                  |
| Reporting    | Dashboard, ekspor, agregasi                                     |
| Audit        | Audit event dan pencarian audit                                 |
| Shared       | Primitive teknis kecil; bukan tempat aturan bisnis lintas modul |

Aturan dependensi:

- Modul tidak mengakses tabel modul lain secara bebas.
- Interaksi memakai service boundary internal atau event domain.
- Transaksi lintas modul tetap lokal bila perlu menjaga konsistensi.
- Event eksternal diterbitkan setelah transaksi berhasil melalui transactional outbox.
- Shared module tidak menampung domain model umum tanpa pemilik jelas.

### Alur Data Utama

```mermaid
sequenceDiagram
    actor Buyer as Procurement
    participant Client
    participant API
    participant DB
    participant Worker
    participant External as Carrier/Customs/ERP
    participant Notify as Notification
    participant Audit

    Buyer->>Client: Buat Purchase Order
    Client->>API: POST /api/v1/purchase-orders
    API->>DB: Simpan PO dan outbox event
    API->>Audit: Catat PO_CREATED
    API-->>Client: PO dibuat

    Worker->>DB: Ambil outbox event
    Worker->>External: Sinkronkan PO atau shipment
    External-->>Worker: Hasil sinkronisasi
    Worker->>DB: Simpan status integrasi

    Worker->>External: Ambil milestone dan customs status
    External-->>Worker: Status terbaru
    Worker->>DB: Perbarui milestone secara idempotent
    Worker->>Notify: Kirim event perubahan penting
    Notify-->>Buyer: Email/in-app notification
```

Tahapan bisnis:

1. Procurement membuat dan menyetujui PO.
2. Tim logistik membuat shipment dari satu atau beberapa item PO.
3. Dokumen pengiriman diunggah dan diverifikasi.
4. Integrasi atau pengguna memperbarui milestone keberangkatan dan kedatangan.
5. Tim kepabeanan mencatat deklarasi, pemeriksaan, hold, dan clearance.
6. Gudang menerima barang dan mencatat selisih atau kerusakan.
7. Barang dipindahkan ke lokasi gudang atau disinkronkan ke WMS.
8. Shipment ditutup setelah kuantitas dan dokumen direkonsiliasi.
9. Semua perubahan penting masuk audit log.

### Model Status

Status tidak ditentukan dari string bebas. Backend menegakkan transisi eksplisit.

Contoh lifecycle shipment:

```text
DRAFT
BOOKED
PICKED_UP
DEPARTED
IN_TRANSIT
ARRIVED
CUSTOMS_REVIEW
CUSTOMS_CLEARED
DELIVERED
RECEIVED
CLOSED
CANCELLED
```

Ketentuan:

- `CANCELLED` memerlukan alasan.
- `CUSTOMS_CLEARED` memerlukan bukti clearance atau konfirmasi integrasi.
- `RECEIVED` memerlukan minimal satu receipt valid.
- `CLOSED` memerlukan rekonsiliasi kuantitas dan dokumen wajib.
- Koreksi setelah `CLOSED` memakai proses reopen terotorisasi dan diaudit.
- Milestone historis tidak ditimpa; koreksi menghasilkan revisi atau event baru.

### Konsistensi dan Transaksi

- Transaksi database menjaga perubahan satu use case.
- Transactional outbox mencegah perubahan database berhasil tetapi event hilang.
- Idempotency key wajib untuk create operation dari integrasi dan client yang dapat retry.
- Webhook eksternal disimpan sebelum diproses.
- Event terlambat tidak boleh menurunkan status tanpa aturan rekonsiliasi.
- Conflict response digunakan saat versi data berubah.
- Rekonsiliasi terjadwal mencari perbedaan antara sistem internal dan eksternal.

Konsistensi kuat dipakai untuk:

- Persetujuan PO.
- Perubahan status workflow.
- Kuantitas penerimaan.
- Hak akses.
- Nomor dokumen unik.

Konsistensi eventual dapat dipakai untuk:

- Dashboard agregat.
- Notifikasi.
- Sinkronisasi carrier.
- Search index.
- Laporan berat.

### Keamanan

- Semua koneksi eksternal memakai TLS.
- Autentikasi memakai OpenID Connect atau OAuth 2.0 melalui identity provider.
- Sesi web memakai secure, `HttpOnly`, dan `SameSite` cookie bila memakai cookie.
- API service account memakai credential terpisah dan scope minimum.
- Otorisasi diperiksa pada setiap request dan object.
- Tenant atau organisasi menjadi bagian filter wajib.
- Secret disimpan di secret manager dan dirotasi.
- Data at rest dienkripsi.
- Dokumen sensitif memakai kontrol akses per klasifikasi.
- Input divalidasi pada batas API dan integrasi.
- Query database memakai parameter binding.
- Rate limit diterapkan pada login, upload, webhook, dan endpoint mahal.
- Ekspor data besar memerlukan izin khusus dan audit.
- Backup dienkripsi dan diuji pemulihannya.
- Log melakukan redaksi token, secret, data pribadi, dan dokumen.

### Ketersediaan dan Pemulihan

Target awal:

| Aspek                 | Target MVP                      |
| --------------------- | ------------------------------- |
| Ketersediaan aplikasi | 99,5% per bulan                 |
| RPO                   | Maksimum 15 menit               |
| RTO                   | Maksimum 4 jam                  |
| Backup database       | Otomatis, terenkripsi           |
| Retensi backup        | Sesuai kebijakan perusahaan     |
| Pemulihan             | Uji restore berkala             |
| Object storage        | Versioning dan lifecycle policy |

Backend stateless agar instance dapat diganti tanpa kehilangan sesi bisnis. Database dan object storage memakai layanan terkelola bila tersedia. Deployment memakai rolling update dengan health check.

### Observabilitas

Tiga sinyal utama:

- **Log terstruktur**: `timestamp`, `level`, `service`, `request_id`, `user_id`, `organization_id`, `operation`, dan `error_code`.
- **Metrics**: latency, request rate, error rate, job backlog, retry count, webhook failure, notification failure, dan koneksi database.
- **Trace**: request API, query penting, job, dan panggilan eksternal memakai correlation ID.

Alert minimum:

- Error rate API melewati ambang.
- Latency persentil ke-95 memburuk.
- Job backlog terus naik.
- Integrasi gagal berulang.
- Database mendekati batas koneksi atau kapasitas.
- Storage upload gagal.
- Backup atau restore verification gagal.
- Notifikasi kritis tidak terkirim.
- Tidak ada pembaruan carrier dalam periode yang diharapkan.

### Deployment

Lingkungan:

- Development.
- Test atau staging.
- Production.

Aturan:

- Artefak sama dipromosikan antarlingkungan.
- Konfigurasi berasal dari environment atau secret manager.
- Migrasi database dijalankan sebagai langkah deployment terkontrol.
- Perubahan kompatibel mundur diterapkan sebelum kode yang bergantung padanya.
- Feature flag dipakai hanya untuk rollout berisiko, bukan konfigurasi permanen.
- Rollback aplikasi tidak boleh merusak skema database.
- Data produksi tidak disalin mentah ke non-production.
- Infrastructure as Code dipakai untuk resource produksi.

### Strategi Skalabilitas

Urutan peningkatan:

1. Optimalkan query dan index berdasarkan metrik.
2. Tambah instance backend stateless.
3. Pisahkan proses API dan worker.
4. Tambah read replica untuk laporan berat.
5. Pindahkan job queue ke message broker bila database-backed queue menjadi bottleneck.
6. Tambah cache untuk data baca yang stabil.
7. Ekstrak modul menjadi layanan hanya bila ada bukti operasional.

Kriteria ekstraksi layanan:

- Modul memerlukan skala jauh berbeda.
- Kegagalan modul mengganggu fungsi inti.
- Deployment modul sering dan independen.
- Batas data serta kepemilikan jelas.
- Tim terpisah memiliki tanggung jawab operasional.
- Beban terukur tidak dapat ditangani monolit secara ekonomis.

Kandidat ekstraksi masa depan:

- Notification service.
- Document processing.
- External integration gateway.
- Reporting dan analytics.

Shipment, customs, receiving, dan audit tetap dalam monolit selama transaksi lintas domain serta konsistensi lebih penting daripada skala independen.

### Keputusan Arsitektur MVP

| Area            | Keputusan                                          |
| --------------- | -------------------------------------------------- |
| Gaya arsitektur | Monolit modular                                    |
| Client          | Responsive web; PWA untuk kebutuhan mobile awal    |
| API             | REST JSON berversi                                 |
| Database        | Database relasional                                |
| Dokumen         | Private object storage                             |
| Job             | Worker terpisah dari basis kode sama               |
| Queue           | Database-backed queue                              |
| Integrasi       | Adapter, webhook, polling, dan SFTP bila perlu     |
| Audit           | Append-only audit event                            |
| Notifikasi      | Modul internal dengan provider eksternal           |
| Deployment      | Container stateless dan layanan data terkelola     |
| Skalabilitas    | Scale up, scale out, lalu ekstraksi berbasis bukti |

## Integrasi dan API

### Tujuan

Lapisan integrasi menyatukan data dan status dari:

- ERP atau WMS
- Supplier
- Freight forwarder
- Carrier dan layanan tracking
- Sistem kepabeanan
- Email
- Webhook mitra

Integrasi harus:

- Menjaga satu identitas shipment sepanjang siklus impor-ekspor.
- Menerima pembaruan duplikat atau terlambat tanpa merusak status.
- Menyimpan payload sumber untuk audit.
- Memisahkan gangguan mitra dari proses utama.
- Mendukung rekonsiliasi dan pemrosesan ulang.
- Tidak mengekspos kredensial, data komersial, atau dokumen kepabeanan tanpa otorisasi.

### Arsitektur Integrasi

```text
ERP/WMS ───────────────┐
Supplier Portal/API ───┤
Freight Forwarder ─────┤
Carrier Tracking ──────┼── API Gateway ── Integration Service ── Event Queue
Customs ───────────────┤                         │                    │
Email ─────────────────┤                         │                    ▼
Webhook ───────────────┘                         ├── Mapping        Tracking Core
                                                ├── Validation         │
                                                ├── Deduplication      ├── Database
                                                └── Audit Log          └── Notification
```

Komponen utama:

| Komponen              | Tanggung jawab                                                 |
| --------------------- | -------------------------------------------------------------- |
| API Gateway           | TLS, autentikasi, rate limit, batas ukuran payload, request ID |
| Integration Service   | Validasi, pemetaan, idempotency, orkestrasi konektor           |
| Event Queue           | Buffer, retry asinkron, isolasi kegagalan mitra                |
| Connector             | Adaptasi protokol dan format tiap sistem eksternal             |
| Tracking Core         | Aturan transisi status dan pembentukan timeline                |
| Reconciliation Worker | Pencocokan data, polling, perbaikan data tertinggal            |
| Dead-Letter Queue     | Menyimpan pesan gagal permanen untuk pemeriksaan               |
| Audit Log             | Mencatat permintaan, respons, aktor, waktu, dan perubahan      |

Proses bisnis utama tidak menunggu API eksternal jika hasil tidak diperlukan secara sinkron. Permintaan eksternal masuk divalidasi cepat, disimpan, lalu diproses asinkron.

### Prinsip Kontrak API

- Protokol utama: HTTPS dengan JSON.
- Versi API pada path: `/api/v1/...`.
- Waktu: ISO 8601 UTC, contoh `2025-03-08T14:30:00Z`.
- Tanggal tanpa waktu: `YYYY-MM-DD`.
- Negara: ISO 3166-1 alpha-2.
- Mata uang: ISO 4217.
- Satuan: kode UN/CEFACT Recommendation 20 jika tersedia.
- Nomor kontainer: ISO 6346.
- Lokasi pelabuhan: UN/LOCODE.
- Encoding: UTF-8.
- ID internal: UUID.
- Nomor dokumen eksternal disimpan sebagai string. Nol awal tidak boleh hilang.
- Nilai uang dikirim sebagai string desimal, bukan floating-point.
- Field baru bersifat kompatibel ke belakang. Konsumen harus mengabaikan field yang tidak dikenal.
- Perubahan breaking memakai versi API baru.

Header standar:

```http
Authorization: Bearer <access_token>
Content-Type: application/json
Accept: application/json
X-Request-ID: 6f8bc7be-5a83-4db8-94a5-e34e522f24a2
Idempotency-Key: 88f33b24-6980-4693-ae1d-64bbbd5802c7
```

Respons error:

```json
{
  "error": {
    "code": "SHIPMENT_NOT_FOUND",
    "message": "Shipment tidak ditemukan",
    "request_id": "6f8bc7be-5a83-4db8-94a5-e34e522f24a2",
    "details": [
      {
        "field": "shipment_id",
        "reason": "unknown_id"
      }
    ]
  }
}
```

Kode HTTP:

| Kode  | Penggunaan                                          |
| ----- | --------------------------------------------------- |
| `200` | Permintaan berhasil                                 |
| `201` | Sumber daya dibuat                                  |
| `202` | Diterima untuk proses asinkron                      |
| `204` | Berhasil tanpa body                                 |
| `400` | Format atau parameter tidak valid                   |
| `401` | Kredensial tidak ada atau tidak valid               |
| `403` | Kredensial valid, izin tidak cukup                  |
| `404` | Sumber daya tidak ditemukan                         |
| `409` | Konflik versi, status, atau idempotency             |
| `422` | Payload valid secara sintaksis, gagal aturan bisnis |
| `429` | Rate limit terlampaui                               |
| `500` | Kesalahan internal                                  |
| `502` | Respons mitra tidak valid                           |
| `503` | Layanan sementara tidak tersedia                    |
| `504` | Mitra melewati timeout                              |

### API Utama

| Method  | Endpoint                                      | Fungsi                            |
| ------- | --------------------------------------------- | --------------------------------- |
| `POST`  | `/api/v1/purchase-orders`                     | Membuat atau mengimpor PO         |
| `PATCH` | `/api/v1/purchase-orders/{id}`                | Memperbarui PO                    |
| `POST`  | `/api/v1/shipments`                           | Membuat shipment                  |
| `GET`   | `/api/v1/shipments/{id}`                      | Mengambil detail shipment         |
| `GET`   | `/api/v1/shipments/{id}/timeline`             | Mengambil riwayat milestone       |
| `POST`  | `/api/v1/shipments/{id}/events`               | Menambahkan event tracking        |
| `POST`  | `/api/v1/shipments/{id}/documents`            | Mendaftarkan dokumen              |
| `POST`  | `/api/v1/shipments/{id}/customs-declarations` | Mendaftarkan deklarasi kepabeanan |
| `POST`  | `/api/v1/receipts`                            | Mencatat penerimaan barang        |
| `POST`  | `/api/v1/webhook-subscriptions`               | Mendaftarkan tujuan webhook       |
| `GET`   | `/api/v1/integration-jobs/{id}`               | Memeriksa hasil proses asinkron   |

Contoh event tracking:

```json
{
  "event_id": "evt-carrier-928173",
  "event_type": "VESSEL_DEPARTED",
  "occurred_at": "2025-03-08T14:30:00Z",
  "reported_at": "2025-03-08T14:35:12Z",
  "shipment_reference": {
    "shipment_id": "d328c65e-d930-4fa7-acdb-028532ea9aa1",
    "booking_number": "BKG123456",
    "bill_of_lading": "BL987654"
  },
  "location": {
    "unlocode": "SGSIN",
    "name": "Singapore"
  },
  "transport": {
    "mode": "SEA",
    "vessel_name": "MV EXAMPLE",
    "voyage_number": "V0123"
  },
  "source": {
    "system": "carrier",
    "partner_code": "CARRIER_A"
  }
}
```

Respons:

```json
{
  "id": "717a58c9-dab2-45a1-99c0-4fe845cc8e10",
  "status": "accepted",
  "duplicate": false,
  "request_id": "6f8bc7be-5a83-4db8-94a5-e34e522f24a2"
}
```

### Integrasi ERP atau WMS

#### Cakupan Data

ERP menjadi sumber utama untuk:

- Purchase Order
- Supplier
- SKU dan deskripsi barang
- Kuantitas dan satuan
- Nilai dan mata uang
- Incoterms
- Cost center atau proyek
- Invoice dan pembayaran, jika diperlukan

WMS menjadi sumber utama untuk:

- Advance Shipping Notice
- Jadwal penerimaan
- Goods receipt
- Hasil pemeriksaan kuantitas
- Lokasi gudang dan bin
- Putaway
- Selisih, kerusakan, dan penolakan

Sistem tracking menjadi sumber utama untuk:

- Shipment dan konsolidasi
- Milestone transportasi
- ETA dan perubahan ETA
- Status kepabeanan
- Timeline lintas mitra
- Bukti dan histori integrasi

#### Pola Integrasi

Prioritas:

1. REST API dan webhook.
2. Message broker yang sudah tersedia.
3. SFTP dengan CSV atau JSON.
4. Polling terjadwal.
5. Input manual untuk pengecualian.

Sinkronisasi:

| Data               | Arah                                 | Pemicu                     |
| ------------------ | ------------------------------------ | -------------------------- |
| PO                 | ERP ke sistem tracking               | PO dibuat atau disetujui   |
| Shipment reference | Sistem tracking ke ERP               | Shipment dibuat            |
| ASN                | Supplier atau sistem tracking ke WMS | Barang siap dikirim        |
| ETA                | Sistem tracking ke ERP/WMS           | ETA berubah material       |
| Customs status     | Sistem tracking ke ERP               | Status berubah             |
| Goods receipt      | WMS ke sistem tracking dan ERP       | Penerimaan dikonfirmasi    |
| Putaway            | WMS ke sistem tracking               | Barang masuk lokasi gudang |
| Discrepancy        | WMS ke sistem tracking               | Selisih ditemukan          |

Pembaruan PO memakai `external_id`, `source_system`, dan `source_version`. Versi lebih lama ditolak atau disimpan tanpa menimpa data terbaru.

#### File Batch

Format file wajib memiliki:

- `batch_id`
- `record_id`
- `operation`
- `source_updated_at`
- Identitas bisnis
- Field wajib sesuai jenis data

Aturan SFTP:

- Folder masuk: `/inbound`
- Folder hasil: `/outbound`
- Folder arsip: `/archive`
- File sementara memakai ekstensi `.part`.
- Pengirim mengganti nama setelah upload selesai.
- File hasil berisi jumlah berhasil, gagal, dan alasan per baris.
- File dipindah ke arsip hanya setelah checksum dan pemrosesan berhasil.
- Retensi file mengikuti kebijakan data perusahaan.

### Integrasi Supplier

Supplier dapat memakai portal, API, atau file untuk mengirim:

- Konfirmasi PO
- Tanggal barang siap
- Packing list
- Commercial invoice
- Certificate of origin
- Nomor seri atau batch
- Detail kemasan
- ASN
- Perubahan kuantitas
- Dokumen barang berbahaya bila relevan

Identitas utama:

1. `supplier_code`
2. `purchase_order_number`
3. `purchase_order_line`
4. `supplier_shipment_reference`

Validasi:

- Supplier hanya dapat mengakses PO miliknya.
- Kuantitas ASN tidak boleh melebihi toleransi PO tanpa persetujuan.
- SKU supplier dipetakan ke SKU internal.
- Dokumen diperiksa tipe file, ukuran, malware, dan checksum.
- Perubahan tanggal atau kuantitas setelah cut-off menghasilkan exception.
- Data rekening bank tidak diterima lewat endpoint tracking.

Portal supplier memakai autentikasi pengguna dengan MFA. API supplier memakai OAuth 2.0 Client Credentials atau mTLS sesuai kemampuan mitra.

### Integrasi Freight Forwarder

Freight forwarder mengirim:

- Booking confirmation
- House Bill of Lading atau House Air Waybill
- Master Bill of Lading atau Master Air Waybill
- Container dan seal
- Vessel, voyage, flight
- ETD dan ETA
- Transshipment
- Pickup dan delivery
- Biaya tambahan, jika ruang lingkup mencakup biaya
- Dokumen transportasi
- Exception dan alasan keterlambatan

Satu shipment dapat memiliki beberapa leg dan beberapa forwarder. Data disimpan per leg, bukan ditimpa pada tingkat shipment.

Kunci pencocokan:

| Prioritas | Kunci                              |
| --------- | ---------------------------------- |
| 1         | ID shipment internal               |
| 2         | Booking number dan forwarder       |
| 3         | House document number              |
| 4         | Master document number             |
| 5         | Container number dan rentang waktu |
| 6         | PO dan referensi supplier          |

Pencocokan ambigu tidak dipilih otomatis. Event masuk antrean rekonsiliasi manual.

### Integrasi Carrier Tracking

Metode:

- Carrier API
- Aggregator tracking
- Webhook carrier
- EDI
- Polling portal resmi jika diizinkan kontrak dan hukum

Data utama:

- Booking
- Container
- Bill of Lading atau Air Waybill
- Milestone aktual
- Estimasi keberangkatan dan kedatangan
- Lokasi
- Vessel atau flight
- Rollover
- Transshipment
- Discharge
- Gate in dan gate out
- Proof of delivery

Polling adaptif:

| Kondisi                | Interval awal         |
| ---------------------- | --------------------- |
| Belum berangkat        | 6 jam                 |
| Dalam perjalanan       | 3 jam                 |
| Mendekati ETA 48 jam   | 1 jam                 |
| Sudah diterima         | Polling dihentikan    |
| Carrier gagal berulang | Backoff sampai 24 jam |

Interval tunduk pada rate limit kontrak. Webhook carrier menggantikan polling jika cakupan event memadai. Rekonsiliasi harian tetap berjalan untuk mendeteksi event hilang.

Event carrier tidak langsung menentukan status final. Mesin aturan memeriksa urutan, sumber, waktu kejadian, dan status saat ini.

Contoh:

- `DISCHARGED` boleh datang setelah `GATE_OUT` karena keterlambatan pelaporan.
- Event lama masuk timeline tanpa menurunkan status terkini.
- ETA baru menggantikan ETA lama hanya jika sumber dan waktu laporan lebih baru.
- Event koreksi disimpan sebagai revisi, bukan menghapus histori.

### Integrasi Kepabeanan

Integrasi customs dapat memakai API resmi, National Single Window, customs broker, EDI, atau unggah dokumen manual.

Data keluar:

- Importir atau eksportir
- Consignee dan shipper
- Nomor deklarasi
- HS code
- Deskripsi barang
- Negara asal
- Nilai pabean
- Mata uang
- Berat dan kuantitas
- Invoice
- Packing list
- Dokumen transportasi
- Perizinan terkait

Data masuk:

- Nomor penerimaan deklarasi
- Jalur pemeriksaan
- Permintaan dokumen
- Hasil pemeriksaan
- Penetapan bea dan pajak
- Status pembayaran
- Persetujuan pengeluaran
- Penolakan dan kode alasan

Kontrol:

- HS code dan nilai pabean memerlukan validasi sebelum pengiriman.
- Perubahan deklarasi setelah submit memerlukan versi dan persetujuan.
- Respons resmi disimpan utuh untuk audit.
- Status customs tidak boleh diubah manual tanpa alasan, bukti, pengguna, dan timestamp.
- Dokumen sensitif dienkripsi saat tersimpan.
- Akses dibatasi per badan hukum, negara, dan peran.
- Nomor identitas, data pajak, serta dokumen resmi ditutup dari log aplikasi.

Jika customs tidak menyediakan API real-time, konektor memakai polling terjadwal. Interval mengikuti batas layanan resmi. Status terminal seperti `RELEASED` tetap direkonsiliasi sampai dokumen keputusan tersimpan.

### Integrasi Email

Email dipakai sebagai kanal fallback, bukan sumber utama jika API tersedia.

Kasus penggunaan:

- Menerima booking confirmation.
- Menerima invoice atau packing list.
- Menerima pemberitahuan customs.
- Mengirim exception dan permintaan tindakan.
- Mengirim ringkasan status.

Penerimaan email:

- Mailbox khusus per lingkungan atau proses.
- Pengirim diperiksa memakai allowlist domain dan identitas mitra.
- SPF, DKIM, dan DMARC diperiksa bila tersedia.
- Lampiran dipindai malware.
- Tipe file diverifikasi dari isi, bukan ekstensi saja.
- Ukuran, jumlah lampiran, dan total payload dibatasi.
- Email asli disimpan sebagai bukti dengan retensi terbatas.
- Parser mengekstrak referensi seperti PO, booking, container, dan bill number.
- Hasil ekstraksi dengan keyakinan rendah masuk antrean verifikasi manual.
- Instruksi keuangan atau perubahan rekening tidak pernah diproses otomatis dari email.

Pengiriman email:

- Template memiliki kode versi.
- Email mencantumkan referensi bisnis dan tautan portal, bukan dokumen sensitif jika tidak perlu.
- Tautan dokumen memakai token sekali pakai atau masa berlaku pendek.
- Bounce, complaint, dan delivery status dicatat.
- Pengiriman ulang dibatasi untuk mencegah spam.

### Webhook Keluar

Event webhook:

- `purchase_order.created`
- `purchase_order.updated`
- `shipment.created`
- `shipment.status_changed`
- `shipment.eta_changed`
- `shipment.exception_raised`
- `customs.status_changed`
- `receipt.completed`
- `warehouse.putaway_completed`
- `document.available`

Payload:

```json
{
  "id": "wh_evt_01952",
  "type": "shipment.status_changed",
  "occurred_at": "2025-03-08T14:30:00Z",
  "data": {
    "shipment_id": "d328c65e-d930-4fa7-acdb-028532ea9aa1",
    "previous_status": "IN_TRANSIT",
    "current_status": "ARRIVED_AT_PORT"
  }
}
```

Header:

```http
Content-Type: application/json
X-Webhook-ID: wh_evt_01952
X-Webhook-Timestamp: 1741444200
X-Webhook-Signature: v1=<hex_hmac_sha256>
```

Tanda tangan dihitung dari:

```text
X-Webhook-Timestamp + "." + raw_request_body
```

Penerima wajib:

1. Memverifikasi HTTPS dan tanda tangan memakai secret aktif.
2. Menolak timestamp di luar toleransi lima menit.
3. Mendeduplikasi `X-Webhook-ID`.
4. Mengembalikan `2xx` setelah payload tersimpan, bukan setelah seluruh proses bisnis selesai.
5. Memproses payload secara asinkron.

Secret webhook:

- Dibuat unik per subscription.
- Ditampilkan hanya saat pembuatan atau rotasi.
- Disimpan terenkripsi.
- Dapat memiliki secret lama dan baru selama masa rotasi.
- Tidak dikirim melalui email atau log.

Webhook dinonaktifkan otomatis setelah kegagalan terus-menerus sesuai kebijakan operasional. Pemilik subscription menerima notifikasi dan dapat menjalankan replay.

### Autentikasi dan Otorisasi

| Kanal           | Metode utama                   | Alternatif                  |
| --------------- | ------------------------------ | --------------------------- |
| API internal    | OAuth 2.0 Client Credentials   | Identitas workload platform |
| API mitra       | OAuth 2.0 Client Credentials   | mTLS plus API key           |
| Portal pengguna | OpenID Connect dan MFA         | SSO perusahaan              |
| Webhook keluar  | HMAC-SHA256                    | mTLS                        |
| SFTP            | SSH key                        | SSH certificate             |
| Email masuk     | SPF, DKIM, DMARC dan allowlist | Verifikasi manual           |

Ketentuan:

- TLS minimum 1.2; TLS 1.3 diprioritaskan.
- Token berumur pendek.
- Scope minimum, contoh `shipment:read`, `shipment:write`, `customs:write`.
- Kredensial berbeda per mitra dan lingkungan.
- API key tidak boleh menjadi satu-satunya kontrol untuk data sensitif.
- Kredensial disimpan di secret manager.
- Rotasi tidak memerlukan downtime.
- Semua akses administratif dan perubahan kredensial diaudit.
- Data tenant atau badan hukum dibatasi pada query dan otorisasi, bukan hanya antarmuka.

### Idempotency dan Deduplication

Semua operasi `POST` yang membuat atau mengubah state menerima `Idempotency-Key`.

Aturan:

- Kunci unik per klien dan operasi.
- Masa simpan minimum 24 jam; operasi kepabeanan dan penerimaan minimum 30 hari.
- Request ulang dengan kunci dan payload sama mengembalikan hasil awal.
- Request ulang dengan kunci sama tetapi payload berbeda mengembalikan `409`.
- Respons gagal validasi `4xx` boleh diperbaiki dengan kunci baru.
- Timeout klien tidak berarti operasi gagal. Klien mengulang dengan kunci sama.

Event eksternal dideduplikasi memakai urutan:

1. ID event dari sumber.
2. Kombinasi sumber, jenis event, referensi, waktu kejadian, dan lokasi.
3. Hash payload ternormalisasi.

Deduplication tidak menghapus payload. Rekaman duplikat ditandai dan ditautkan ke event utama.

### Retry dan Backoff

Retry hanya untuk kegagalan sementara:

- Timeout
- Gangguan jaringan
- `408`
- `425`
- `429`
- `500`
- `502`
- `503`
- `504`

Jangan retry otomatis:

- `400`
- `401` sebelum kredensial diperbarui
- `403`
- `404`, kecuali konsistensi eventual sudah diketahui
- `409` yang memerlukan resolusi versi
- `422`

Kebijakan default:

| Percobaan | Jeda dasar |
| --------: | ---------: |
|         1 |    1 detik |
|         2 |    2 detik |
|         3 |    4 detik |
|         4 |    8 detik |
|         5 |   16 detik |

Tambahkan jitter acak 0–50%. Hormati `Retry-After`. Pekerjaan asinkron dapat melanjutkan backoff sampai 24 jam sesuai kritikalitas. Setelah batas tercapai, pesan masuk Dead-Letter Queue.

Operasi retry harus idempotent. Circuit breaker dibuka saat error rate atau timeout melewati ambang. Probe terbatas dipakai saat masa pemulihan.

### Timeout

| Operasi              | Connect timeout | Response timeout |
| -------------------- | --------------: | ---------------: |
| API internal sinkron |         2 detik |         10 detik |
| API mitra            |         3 detik |         20 detik |
| Carrier tracking     |         3 detik |         30 detik |
| Customs submit       |         5 detik |         60 detik |
| Webhook keluar       |         3 detik |         10 detik |
| Upload dokumen       |         5 detik |        120 detik |

Batas dapat disesuaikan per mitra berdasarkan kontrak. Tidak ada request tanpa timeout. Proses panjang memakai `202 Accepted` dan status job, bukan koneksi HTTP panjang.

### Rate Limit

Rate limit diterapkan per klien, endpoint, tenant, dan tingkat sensitivitas.

Batas awal:

| Endpoint             |                   Batas |
| -------------------- | ----------------------: |
| Read API             | 600 request/menit/klien |
| Write API            | 120 request/menit/klien |
| Upload dokumen       |  30 request/menit/klien |
| Webhook subscription |  20 request/menit/klien |
| Authentication       |     20 request/menit/IP |

Header respons:

```http
RateLimit-Limit: 120
RateLimit-Remaining: 37
RateLimit-Reset: 1741444260
Retry-After: 15
```

Bulk endpoint dipakai untuk volume besar. Ukuran batch default maksimum 500 record. Satu record gagal tidak menggagalkan seluruh batch; respons memuat hasil per record.

### Pemetaan Data

Canonical Data Model mencegah model internal bergantung pada format mitra.

Entitas utama:

- `PurchaseOrder`
- `PurchaseOrderLine`
- `Shipment`
- `TransportLeg`
- `Package`
- `Container`
- `TrackingEvent`
- `CustomsDeclaration`
- `Document`
- `Receipt`
- `WarehouseMovement`
- `BusinessPartner`
- `Location`

Contoh pemetaan:

| Data eksternal | Field canonical                  | Aturan                                     |
| -------------- | -------------------------------- | ------------------------------------------ |
| `po_no`        | `purchase_order.external_number` | Trim; pertahankan nol awal                 |
| `supplier_id`  | `supplier.external_id`           | Dipetakan per sumber                       |
| `BL_NO`        | `transport_document.number`      | Hilangkan spasi pemisah, simpan nilai asli |
| `containerNo`  | `container.number`               | Huruf besar; validasi ISO 6346             |
| `eventDate`    | `tracking_event.occurred_at`     | Konversi timezone sumber ke UTC            |
| `portCode`     | `location.unlocode`              | Validasi UN/LOCODE                         |
| `qty`          | `quantity.value`                 | Desimal; tidak memakai floating-point      |
| `uom`          | `quantity.unit`                  | Peta ke kode satuan canonical              |
| `currency`     | `amount.currency`                | Validasi ISO 4217                          |
| `status`       | `source_status`                  | Simpan asli lalu peta ke status canonical  |

Setiap konektor menyimpan:

- Versi mapping
- Payload mentah
- Payload canonical
- Hasil validasi
- Waktu transformasi
- ID korelasi
- Sumber dan endpoint
- Checksum payload

Mapping status bersifat eksplisit:

| Status sumber                  | Status canonical                 |
| ------------------------------ | -------------------------------- |
| `BOOKED`, `Booking Confirmed`  | `BOOKED`                         |
| `PICKED_UP`, `Cargo Collected` | `PICKED_UP`                      |
| `DEPARTED`, `Loaded on Vessel` | `IN_TRANSIT`                     |
| `ARRIVED`, `Vessel Arrived`    | `ARRIVED_AT_PORT`                |
| `CUSTOMS_RELEASED`, `Released` | `CUSTOMS_RELEASED`               |
| `DELIVERED`, `POD`             | `DELIVERED`                      |
| Nilai tidak dikenal            | `UNKNOWN` plus exception mapping |

Status tidak dikenal tidak dipaksa ke status terdekat. Sistem mencatat exception dan mempertahankan nilai sumber.

### Urutan dan Konsistensi Event

Event dapat datang tidak berurutan. Sistem memakai:

- `occurred_at` untuk timeline bisnis.
- `reported_at` untuk waktu pelaporan sumber.
- `received_at` untuk waktu diterima platform.
- `source_sequence` jika mitra menyediakannya.
- Prioritas sumber per jenis data.

Aturan resolusi:

1. Event valid selalu masuk histori.
2. Status terkini hanya berubah jika transisi diizinkan.
3. Event lama tidak menurunkan status terminal.
4. Koreksi sumber membuat revisi dengan referensi event sebelumnya.
5. Konflik lintas sumber memakai prioritas sumber dan masuk laporan rekonsiliasi.
6. Perubahan manual tidak menghapus data sumber.

Konsistensi antar sistem bersifat eventual. Target propagasi:

- Event kritis: kurang dari 5 menit.
- Event tracking umum: kurang dari 15 menit.
- Sinkronisasi batch: sesuai jadwal, maksimum 24 jam.

### Penanganan Kegagalan

Kategori kegagalan:

| Kategori         | Contoh                    | Tindakan                                 |
| ---------------- | ------------------------- | ---------------------------------------- |
| Validasi         | Field wajib kosong        | Tolak, tampilkan field dan alasan        |
| Autentikasi      | Token kedaluwarsa         | Refresh sekali, lalu hentikan            |
| Otorisasi        | Scope kurang              | Jangan retry; eskalasi konfigurasi       |
| Rate limit       | `429`                     | Hormati `Retry-After`                    |
| Jaringan         | Timeout, DNS gagal        | Retry dengan backoff dan jitter          |
| Format mitra     | JSON rusak                | Simpan payload, karantina, notifikasi    |
| Mapping          | Status tidak dikenal      | Simpan sebagai `UNKNOWN`, buat exception |
| Konflik bisnis   | Kuantitas melebihi PO     | Tahan proses, minta persetujuan          |
| Duplikat         | Event sama diterima ulang | Tandai duplikat, jangan ulangi efek      |
| Dependensi gagal | Customs tidak tersedia    | Antrekan, tampilkan status tertunda      |
| Gagal permanen   | Retry habis               | Pindah ke Dead-Letter Queue              |

Setiap kegagalan memuat:

- `request_id`
- `correlation_id`
- Mitra dan konektor
- Operasi
- Waktu
- Kategori
- Kode error
- Payload reference
- Jumlah retry
- Tindakan berikutnya
- Pemilik penyelesaian

Pemrosesan ulang dari Dead-Letter Queue harus:

1. Memerlukan izin operasional.
2. Menampilkan payload dan alasan gagal.
3. Memakai aturan idempotency yang sama.
4. Mencatat pengguna, waktu, dan alasan replay.
5. Mencegah replay massal tanpa batas batch dan konfirmasi.

### Rekonsiliasi

Job rekonsiliasi membandingkan:

- PO ERP dengan shipment aktif.
- ASN supplier dengan packing aktual.
- Booking forwarder dengan carrier.
- Event carrier dengan status shipment.
- Deklarasi customs dengan dokumen dan status pembayaran.
- Goods receipt WMS dengan kuantitas shipment.
- Putaway dengan penerimaan selesai.

Hasil:

- `MATCHED`
- `MISSING_SOURCE`
- `MISSING_TARGET`
- `VALUE_MISMATCH`
- `DUPLICATE`
- `STALE`
- `AMBIGUOUS`

Selisih kritis membuat exception dan notifikasi. Perbaikan otomatis hanya untuk aturan deterministik, dapat diaudit, dan dapat dibalik.

### Observability dan Audit

Metrik minimum:

- Request per konektor
- Success rate
- Error rate per kode
- Latensi persentil 50, 95, dan 99
- Jumlah retry
- Rate limit hit
- Queue depth
- Umur pesan tertua
- Dead-Letter Queue count
- Webhook delivery success
- Waktu propagasi event
- Jumlah mapping tidak dikenal
- Rekonsiliasi gagal

Log terstruktur memuat:

```json
{
  "timestamp": "2025-03-08T14:35:12Z",
  "level": "ERROR",
  "request_id": "6f8bc7be-5a83-4db8-94a5-e34e522f24a2",
  "correlation_id": "shipment:d328c65e-d930-4fa7-acdb-028532ea9aa1",
  "connector": "carrier_a",
  "operation": "fetch_tracking",
  "error_code": "UPSTREAM_TIMEOUT",
  "retry_count": 3
}
```

Jangan mencatat:

- Access token
- API key
- Secret webhook
- Password
- Dokumen penuh
- Nomor identitas lengkap
- Informasi rekening
- Data pribadi yang tidak diperlukan

Audit log bersifat append-only. Koreksi membuat entri baru. Retensi mengikuti kebutuhan hukum, kepabeanan, kontrak, dan kebijakan perusahaan.

### SLA dan Target Operasional

| Indikator                |                         Target awal |
| ------------------------ | ----------------------------------: |
| Ketersediaan API         |                     99,9% per bulan |
| Penerimaan webhook       |                     99,9% per bulan |
| Latensi read API p95     |                  kurang dari 500 ms |
| Latensi write API p95    | kurang dari 1 detik, di luar upload |
| Pemrosesan event p95     |                 kurang dari 5 menit |
| Delivery webhook pertama |                 kurang dari 1 menit |
| Rekonsiliasi harian      |     selesai sebelum jam operasional |
| Recovery Point Objective |                   maksimum 15 menit |
| Recovery Time Objective  |                      maksimum 4 jam |

SLA mitra dicatat per konektor. Dashboard membedakan kegagalan internal dan kegagalan upstream.

### Pengujian Integrasi

Setiap konektor wajib memiliki:

- Contract test terhadap schema.
- Test autentikasi dan rotasi kredensial.
- Test idempotency.
- Test event duplikat dan tidak berurutan.
- Test timeout, retry, dan rate limit.
- Test payload rusak dan field tidak dikenal.
- Test perubahan timezone dan daylight saving.
- Test angka desimal, mata uang, dan satuan.
- Test file besar pada batas yang diizinkan.
- Test replay webhook.
- Test pemulihan dari Dead-Letter Queue.
- Test isolasi tenant dan badan hukum.

Mitra memakai sandbox sebelum produksi. Aktivasi produksi memerlukan verifikasi endpoint, kredensial, IP atau sertifikat, mapping, rate limit, kontak insiden, dan prosedur rollback.

### Versi dan Perubahan Kontrak

Perubahan non-breaking:

- Menambah field opsional.
- Menambah nilai enum dengan fallback `UNKNOWN`.
- Menambah endpoint.
- Menambah jenis webhook yang harus didaftarkan eksplisit.

Perubahan breaking:

- Menghapus atau mengganti nama field.
- Mengubah tipe data.
- Mengubah makna field.
- Menjadikan field opsional sebagai wajib.
- Mengubah aturan autentikasi tanpa masa transisi.

Versi lama mendapat masa deprecasi minimum enam bulan, kecuali ada risiko keamanan. Notifikasi perubahan dikirim melalui portal integrasi, email teknis, dan header deprecasi:

```http
Deprecation: true
Sunset: Sat, 08 Nov 2025 00:00:00 GMT
Link: <https://docs.example.com/migrations/v2>; rel="deprecation"
```

### Kepemilikan dan Dukungan

Setiap konektor memiliki:

- Pemilik bisnis
- Pemilik teknis
- Mitra dan kontak eskalasi
- Data yang dipertukarkan
- Arah integrasi
- Jadwal atau pemicu
- Kredensial dan tanggal rotasi
- SLA
- Rate limit
- Versi kontrak
- Runbook
- Dashboard dan alert
- Prosedur rekonsiliasi
- Prosedur penghentian

Insiden kritis mencakup kehilangan data, duplikasi efek bisnis, kebocoran data, kegagalan customs mendekati batas waktu, dan ketidaksesuaian goods receipt material. Insiden tersebut memicu eskalasi, penghentian replay otomatis bila perlu, preservasi bukti, dan rekonsiliasi penuh setelah pemulihan.

## Keamanan dan Kepatuhan

### Tujuan

Keamanan melindungi kerahasiaan, integritas, ketersediaan, dan keterlacakan data selama siklus impor-ekspor. Kontrol berlaku untuk aplikasi, API, basis data, dokumen, integrasi, infrastruktur, backup, dan proses operasional.

Prinsip utama:

- Hak akses minimum.
- Pemisahan tugas.
- Penolakan akses secara default.
- Isolasi data antarperusahaan.
- Enkripsi menyeluruh.
- Jejak audit tidak dapat diubah.
- Pengumpulan data pribadi minimum.
- Retensi berbasis kewajiban hukum dan kebutuhan bisnis.
- Pemulihan teruji, bukan hanya backup tersedia.

### Autentikasi

- Gunakan penyedia identitas perusahaan melalui OIDC atau SAML 2.0 bila tersedia.
- Wajibkan MFA untuk administrator, approver, petugas kepabeanan, dan pengguna dengan akses ekspor data.
- Terapkan MFA untuk semua pengguna eksternal.
- Batasi sesi tidak aktif maksimal 30 menit untuk peran sensitif dan 8 jam untuk peran lain.
- Cabut seluruh sesi setelah password diubah, akun dinonaktifkan, atau insiden keamanan terdeteksi.
- Lindungi login dengan rate limiting, deteksi brute-force, dan penguncian sementara.
- Simpan password lokal hanya bila SSO tidak tersedia. Hash menggunakan Argon2id atau bcrypt dengan parameter sesuai kemampuan platform.
- Jangan simpan password, token, atau kode MFA dalam log.
- Nonaktifkan akun maksimal 24 jam setelah hubungan kerja atau kontrak berakhir.
- Lakukan tinjauan akun dan hak akses minimal setiap tiga bulan.

### Otorisasi Berbasis Peran

RBAC diterapkan pada setiap endpoint API, aksi antarmuka, ekspor data, unduhan dokumen, dan proses otomatis. Pemeriksaan UI tidak menggantikan pemeriksaan pada server.

| Peran                    | Akses utama                                           | Batasan                                     |
| ------------------------ | ----------------------------------------------------- | ------------------------------------------- |
| Administrator Platform   | Konfigurasi platform, tenant, integrasi, pemantauan   | Tidak boleh menyetujui transaksi bisnis     |
| Administrator Perusahaan | Pengguna, peran, master data perusahaan               | Hanya perusahaan sendiri                    |
| Procurement              | Membuat dan mengubah Purchase Order                   | Tidak boleh menyetujui PO milik sendiri     |
| Approver                 | Menyetujui atau menolak PO dan perubahan penting      | Tidak boleh mengubah data sumber            |
| Logistics                | Shipment, container, vessel, airway bill, milestone   | Tidak boleh mengubah keputusan kepabeanan   |
| Customs/Compliance       | Dokumen kepabeanan, klasifikasi HS, izin, pemeriksaan | Tidak boleh menghapus dokumen final         |
| Warehouse                | Penerimaan, selisih, put-away, barang masuk gudang    | Hanya lokasi gudang yang ditugaskan         |
| Finance                  | Nilai transaksi, biaya, pajak, invoice                | Tidak boleh mengubah status fisik barang    |
| Auditor                  | Membaca data dan audit trail                          | Tanpa akses ubah atau hapus                 |
| Mitra Eksternal          | Data shipment atau dokumen yang ditugaskan            | Akses terbatas waktu, perusahaan, dan objek |
| Integration Service      | Operasi API tertentu                                  | Scope sempit, tanpa login interaktif        |

Aturan tambahan:

- Terapkan pemisahan tugas untuk pembuatan dan persetujuan PO, perubahan rekening, koreksi nilai, pelepasan kepabeanan, serta penghapusan data.
- Perubahan kritis memerlukan persetujuan kedua: nilai PO, HS code, negara asal, consignee, rekening pembayaran, dan dokumen final.
- Izin dapat dibatasi berdasarkan perusahaan, cabang, gudang, negara, jenis transaksi, dan nilai transaksi.
- Akses darurat memakai akun khusus, persetujuan tercatat, durasi maksimal 4 jam, dan tinjauan setelah penggunaan.
- Larang akun bersama.
- Service account tidak boleh memiliki akses interaktif.
- Hak akses kadaluarsa otomatis sesuai masa kontrak atau penugasan.

### Pembatasan Akses Perusahaan

Sistem memakai model multi-tenant. Setiap data bisnis memiliki `company_id` atau identitas tenant setara.

- Server mengambil identitas perusahaan dari sesi atau token terverifikasi, bukan dari nilai yang dipercaya langsung dari klien.
- Semua query, cache key, pencarian, laporan, ekspor, objek penyimpanan, dan event wajib dibatasi tenant.
- Gunakan row-level security basis data bila didukung.
- Dokumen disimpan pada namespace atau bucket prefix terpisah per tenant.
- URL dokumen memakai signed URL berumur maksimal 15 menit.
- Pengguna lintas perusahaan memerlukan relasi eksplisit, scope objek, tujuan akses, dan tanggal kedaluwarsa.
- Administrator platform tidak mendapat akses isi dokumen secara default. Akses dukungan memerlukan tiket, persetujuan, durasi terbatas, dan audit.
- Pengujian wajib mencakup upaya akses objek tenant lain melalui ID, URL, API, pencarian, ekspor, dan cache.

### Enkripsi

#### Saat Transit

- Semua koneksi eksternal dan internal memakai TLS 1.2 atau lebih baru.
- Utamakan TLS 1.3.
- Nonaktifkan protokol dan cipher lemah.
- Gunakan HSTS pada aplikasi web.
- Gunakan mTLS atau autentikasi layanan setara untuk integrasi internal berisiko tinggi.
- Verifikasi sertifikat penuh. Dilarang menonaktifkan validasi TLS pada produksi.
- Gunakan koneksi terenkripsi untuk basis data, message broker, object storage, email relay, dan backup.

#### Saat Tersimpan

- Enkripsi basis data, object storage, log, snapshot, dan backup menggunakan AES-256 atau mekanisme setara dari penyedia platform.
- Kelola kunci melalui KMS atau HSM.
- Pisahkan kunci produksi dan nonproduksi.
- Rotasi kunci minimal setiap 12 bulan atau segera setelah dugaan kompromi.
- Enkripsi tingkat kolom untuk data sangat sensitif seperti nomor identitas, rekening, dan credential integrasi bila data tersebut harus disimpan.
- Jangan salin data produksi ke lingkungan pengembangan. Gunakan data sintetis atau data yang sudah dianonimkan.
- Batasi akses kunci berdasarkan workload identity dan hak minimum.

### Audit Trail

Audit trail mencatat:

- Login berhasil dan gagal.
- Logout, perubahan MFA, reset password, dan pencabutan sesi.
- Pembuatan, perubahan, persetujuan, penolakan, pembatalan, dan penghapusan data.
- Perubahan PO, shipment, HS code, nilai, kuantitas, negara asal, status kepabeanan, dan penerimaan gudang.
- Upload, unduh, pratinjau, penggantian, dan penghapusan dokumen.
- Perubahan pengguna, peran, izin, konfigurasi, retensi, integrasi, dan rahasia.
- Ekspor laporan dan akses massal.
- Penggunaan akses darurat.
- Aktivitas service account dan webhook.
- Operasi backup dan pemulihan.

Setiap entri minimal memuat:

- ID event unik.
- Waktu UTC dari sumber waktu tersinkronisasi.
- Pengguna atau service principal.
- Perusahaan dan scope akses.
- Aksi dan jenis objek.
- ID objek.
- Nilai sebelum dan sesudah untuk perubahan penting.
- Hasil operasi.
- Alamat IP dan user agent bila relevan.
- Correlation ID atau request ID.
- Alasan perubahan atau nomor tiket untuk tindakan sensitif.

Kontrol audit:

- Log audit bersifat append-only.
- Pengguna aplikasi tidak dapat mengubah atau menghapus audit trail.
- Kirim salinan ke penyimpanan terpisah dan tahan perubahan.
- Lindungi data pribadi dalam log melalui masking atau tokenisasi.
- Pertahankan audit trail minimal 10 tahun, kecuali hukum atau kontrak mewajibkan lebih lama.
- Pantau penghapusan massal, ekspor besar, percobaan lintas tenant, perubahan hak akses, dan kegagalan autentikasi berulang.
- Tinjau alert kritis maksimal 15 menit selama layanan pengawasan aktif.

### Retensi dan Pemusnahan Dokumen

| Jenis data                                             |                     Retensi minimum | Perlakuan                                   |
| ------------------------------------------------------ | ----------------------------------: | ------------------------------------------- |
| PO, invoice, packing list, bill of lading, airway bill |                            10 tahun | Arsip terenkripsi dan dapat dicari          |
| Deklarasi serta dokumen kepabeanan                     |                            10 tahun | Tidak dapat diubah setelah final            |
| Dokumen izin, sertifikat asal, dan bukti kepatuhan     | 10 tahun atau masa hukum lebih lama | Pertahankan versi dan status validitas      |
| Audit trail                                            |                            10 tahun | Penyimpanan append-only                     |
| Bukti penerimaan dan data gudang                       |                            10 tahun | Terkait shipment dan PO                     |
| Log operasional biasa                                  |        90 hari aktif, 1 tahun arsip | Masking data pribadi                        |
| Data sementara upload                                  |                     Maksimal 24 jam | Hapus otomatis setelah validasi gagal       |
| Data pribadi nontransaksional                          |    Selama tujuan pemrosesan berlaku | Hapus atau anonimkan setelah tujuan selesai |
| Backup                                                 |                Sesuai jadwal backup | Kedaluwarsa otomatis dan terenkripsi        |

Ketentuan:

- Retensi dapat diperpanjang oleh legal hold, sengketa, audit, investigasi, atau kewajiban regulator.
- Legal hold menghentikan penghapusan sampai pelepasan resmi.
- Penghapusan dilakukan terjadwal, tercatat, dan dapat dibuktikan.
- Hapus data dari sistem aktif lebih dahulu. Backup kedaluwarsa mengikuti siklus retensi tanpa pemulihan selektif untuk menghindari perubahan backup.
- Setelah backup dipulihkan, jalankan kembali daftar penghapusan dan legal hold.
- Gunakan penghapusan kriptografis atau mekanisme aman penyedia storage.
- Dokumentasikan dasar hukum, pemilik data, lokasi penyimpanan, dan masa retensi setiap kategori.

### Backup dan Pemulihan

Target minimum:

- RPO basis data transaksi: 15 menit.
- RTO layanan kritis: 4 jam.
- RTO layanan nonkritis: 24 jam.
- Backup penuh harian.
- Point-in-time recovery untuk basis data minimal 35 hari.
- Snapshot atau arsip bulanan minimal 12 bulan.
- Minimal satu salinan backup pada akun atau lokasi terpisah.
- Minimal satu salinan tahan perubahan atau immutable.
- Enkripsi backup wajib.
- Akses restore terpisah dari akses operasional biasa.

Prosedur:

1. Sistem membuat backup otomatis dan memverifikasi keberhasilan setiap pekerjaan.
2. Pemantauan mengirim alert saat backup gagal, terlambat, atau ukuran berubah tidak wajar.
3. Tim melakukan uji pemulihan basis data minimal setiap tiga bulan.
4. Tim melakukan simulasi pemulihan bencana menyeluruh minimal setiap tahun.
5. Hasil uji mencatat waktu pemulihan, kehilangan data, kegagalan, dan tindakan perbaikan.
6. Runbook pemulihan memuat urutan layanan, pemilik keputusan, credential darurat, validasi integritas, dan komunikasi insiden.
7. Setelah pemulihan, sistem memverifikasi jumlah transaksi, hash dokumen, relasi data, audit trail, serta backlog integrasi sebelum layanan dibuka.

### Pengelolaan Rahasia

- Simpan password layanan, API key, token, sertifikat privat, dan kunci enkripsi dalam secrets manager.
- Dilarang menyimpan rahasia dalam source code, file konfigurasi yang dikomit, image container, tiket, chat, atau log.
- Gunakan workload identity atau short-lived credential bila platform mendukung.
- Batasi akses berdasarkan layanan dan lingkungan.
- Rotasi credential berumur panjang maksimal setiap 90 hari.
- Rotasi segera setelah kebocoran, pergantian personel terkait, atau perubahan vendor.
- Catat pembacaan, perubahan, dan rotasi rahasia.
- Pindai repository dan pipeline untuk mendeteksi rahasia.
- Credential nonproduksi tidak boleh mengakses produksi.
- Sediakan prosedur pencabutan darurat tanpa memerlukan deployment aplikasi.

### Validasi Upload Dokumen

Upload merupakan batas kepercayaan. Semua file dianggap berbahaya sampai lolos pemeriksaan.

- Izinkan hanya tipe file yang diperlukan: PDF, PNG, JPEG, CSV, XLSX, dan format bisnis yang disetujui.
- Validasi MIME type, ekstensi, dan magic bytes. Nama file tidak menentukan tipe.
- Batasi ukuran default maksimal 25 MB per file dan 100 MB per transaksi. Pengecualian memerlukan konfigurasi administrator.
- Tolak executable, script, macro aktif, file terenkripsi tanpa proses khusus, dan arsip bersarang.
- Pindai malware sebelum file tersedia.
- Simpan file baru pada area karantina.
- Gunakan nama objek buatan server. Jangan gunakan path dari nama file pengguna.
- Normalisasi nama file untuk tampilan dan cegah path traversal.
- Hapus metadata tidak diperlukan dari gambar.
- Sajikan file dengan `Content-Disposition: attachment` bila pratinjau aman tidak tersedia.
- Jangan mengeksekusi konten aktif dalam pratinjau.
- Terapkan Content Security Policy dan sandbox pada viewer.
- Hitung hash SHA-256 untuk integritas dan deteksi duplikasi.
- Catat pengunggah, waktu, hash, hasil pemindaian, versi, dan hubungan ke transaksi.
- Penggantian dokumen membuat versi baru. Versi lama tetap tersedia sesuai retensi.
- Proses OCR berjalan pada lingkungan terisolasi dengan CPU, memori, waktu, dan akses jaringan terbatas.
- File gagal validasi dihapus dari karantina maksimal 24 jam dan kegagalannya dicatat.

### Keamanan API dan Integrasi

- Gunakan OAuth 2.0, OIDC, mTLS, atau signed request sesuai jenis integrasi.
- Berikan scope minimum per integrasi.
- Validasi schema, panjang, tipe, rentang, dan enumerasi semua input.
- Terapkan rate limiting per tenant, pengguna, dan credential.
- Gunakan idempotency key untuk pembuatan transaksi dan callback yang dapat diulang.
- Verifikasi signature webhook dan cegah replay memakai timestamp serta nonce.
- Batasi allowlist IP hanya sebagai kontrol tambahan, bukan autentikasi utama.
- Jangan tampilkan stack trace, query, credential, atau data tenant lain dalam respons error.
- Terapkan timeout dan retry terbatas dengan exponential backoff.
- Simpan payload sensitif hanya bila diperlukan. Masking wajib pada log.
- Versikan API dan dokumentasikan masa penghentian versi.
- Integrasi gagal tidak boleh mengubah status bisnis menjadi berhasil.

### Perlindungan Data Pribadi

Pemrosesan mengikuti UU Pelindungan Data Pribadi dan aturan yurisdiksi terkait.

- Tetapkan tujuan dan dasar pemrosesan sebelum data dikumpulkan.
- Kumpulkan data minimum yang diperlukan untuk perdagangan, pengiriman, kepabeanan, dan penerimaan.
- Bedakan data wajib hukum, wajib kontrak, dan opsional.
- Tampilkan pemberitahuan privasi yang menjelaskan tujuan, penerima, lokasi, retensi, dan hak subjek data.
- Batasi akses berdasarkan kebutuhan kerja.
- Masking nomor identitas, rekening, alamat pribadi, dan kontak pada tampilan serta ekspor.
- Sediakan proses akses, koreksi, penghapusan, pembatasan, dan keberatan sesuai hak yang berlaku.
- Verifikasi identitas pemohon sebelum memenuhi permintaan.
- Catat persetujuan bila persetujuan menjadi dasar pemrosesan.
- Kelola transfer lintas negara dengan penilaian perlindungan, kontrak, dan mekanisme hukum yang berlaku.
- Dokumentasikan prosesor, subprosesor, lokasi pemrosesan, dan tanggung jawab insiden.
- Lakukan penilaian dampak pelindungan data untuk pemrosesan berisiko tinggi.
- Data pribadi tidak boleh dipakai untuk pengembangan atau analitik baru tanpa dasar dan tujuan yang sesuai.

### Kepatuhan Perdagangan dan Kepabeanan

- Simpan HS code, negara asal, nilai pabean, incoterm, importir, eksportir, consignee, izin, dan dasar perubahan.
- Pertahankan versi klasifikasi dan tarif sesuai tanggal transaksi.
- Validasi barang terhadap daftar larangan dan pembatasan yang berlaku.
- Lakukan screening pihak transaksi terhadap daftar sanksi dan pihak terlarang yang relevan.
- Lakukan screening saat onboarding, sebelum pengiriman, dan saat daftar referensi berubah.
- Tahan transaksi dengan kecocokan potensial sampai pemeriksaan manual selesai.
- Catat sumber daftar, versi, waktu pemeriksaan, hasil, reviewer, dan keputusan.
- Jangan menghapus atau menimpa hasil screening lama.
- Kelola izin impor-ekspor, kuota, sertifikat, masa berlaku, dan batas penggunaannya.
- Perubahan HS code, negara asal, nilai, atau pihak transaksi setelah persetujuan memicu pemeriksaan ulang.
- Sistem mendukung legal hold untuk audit kepabeanan, sengketa, dan investigasi.
- Tim hukum dan kepatuhan meninjau perubahan aturan minimal setiap tiga bulan serta saat regulator menerbitkan perubahan penting.
- Konfigurasi aturan mengikuti negara asal, transit, tujuan, komoditas, dan entitas terkait. Jangan mengasumsikan satu aturan berlaku global.

### Keamanan Aplikasi dan Infrastruktur

- Terapkan secure coding dan pemeriksaan terhadap OWASP Top 10.
- Lakukan dependency scanning, static analysis, dan secret scanning pada pipeline.
- Blok deployment bila ditemukan kerentanan kritis yang dapat dieksploitasi.
- Perbaiki kerentanan kritis maksimal 7 hari, tinggi 30 hari, sedang 90 hari.
- Patch OS dan komponen internet-facing kritis maksimal 7 hari setelah patch stabil tersedia.
- Pisahkan lingkungan produksi, staging, dan pengembangan.
- Batasi akses produksi melalui identity-aware proxy, MFA, dan perangkat terkelola.
- Larang akses basis data produksi langsung untuk operasi rutin.
- Gunakan infrastructure as code dan review perubahan.
- Lindungi cabang utama dengan review serta pemeriksaan pipeline.
- Jalankan penetration test sebelum peluncuran besar dan minimal setiap tahun.
- Lakukan threat modeling untuk autentikasi, multi-tenant, upload, integrasi, ekspor data, dan pemulihan.
- Kelola inventaris aset, pemilik, klasifikasi data, dan dependensi.

### Monitoring dan Respons Insiden

- Pusatkan log keamanan pada SIEM atau platform monitoring setara.
- Buat alert untuk login anomali, eskalasi hak, lintas tenant, ekspor massal, malware, perubahan rahasia, dan penghapusan besar.
- Sinkronkan waktu seluruh sistem.
- Klasifikasikan tingkat insiden dan tetapkan jalur eskalasi.
- Isolasi credential, akun, integrasi, atau tenant terdampak tanpa mematikan seluruh platform bila memungkinkan.
- Pertahankan bukti dengan chain of custody.
- Nilai dampak terhadap data pribadi, perdagangan, kepabeanan, dan operasi.
- Lakukan pemberitahuan kepada regulator, perusahaan pelanggan, mitra, dan subjek data sesuai tenggat hukum yang berlaku.
- Lakukan post-incident review maksimal 10 hari kerja setelah insiden ditutup.
- Uji tabletop incident response minimal dua kali setahun.

### Verifikasi dan Kriteria Penerimaan

Keamanan dinyatakan siap produksi bila:

- Semua endpoint menolak akses tanpa autentikasi yang sah.
- Uji lintas tenant tidak menemukan kebocoran data.
- Matriks RBAC lolos pengujian untuk aksi baca, tulis, setujui, ekspor, dan hapus.
- MFA aktif untuk seluruh peran wajib.
- Enkripsi transit dan tersimpan terverifikasi.
- Audit trail mencatat seluruh aksi kritis dan tidak dapat diubah pengguna aplikasi.
- Upload berbahaya tertahan di karantina.
- Restore backup memenuhi RPO dan RTO.
- Secret scanning tidak menemukan rahasia aktif dalam repository atau artefak.
- Penetration test tidak menyisakan temuan kritis atau tinggi tanpa mitigasi tertulis.
- Jadwal retensi, legal hold, dan penghapusan otomatis berhasil diuji.
- Daftar aturan perdagangan, sanksi, dan izin memiliki pemilik serta jadwal pembaruan.
- Prosedur insiden, pemulihan, dan pencabutan akses telah diuji dan disetujui pemilik sistem.

## Kebutuhan Nonfungsional

### 1. Ketersediaan dan Keandalan

| Parameter                            |                                                 Target |
| ------------------------------------ | -----------------------------------------------------: |
| Ketersediaan layanan inti            |                                Minimum 99,9% per bulan |
| Ketersediaan portal pelaporan        |                                Minimum 99,5% per bulan |
| Jam operasional                      |                                         24 jam, 7 hari |
| Tingkat keberhasilan transaksi       | Minimum 99,9%, tidak termasuk kegagalan validasi input |
| Pemulihan otomatis layanan stateless |                                       Maksimum 5 menit |
| Pemeliharaan terjadwal               |                               Maksimum 4 jam per bulan |
| Pemberitahuan pemeliharaan           |                        Minimum 3 hari kerja sebelumnya |

Layanan inti mencakup:

- Pembuatan dan perubahan Purchase Order.
- Pencatatan pengiriman dan kontainer.
- Pembaruan status kepabeanan.
- Penerimaan barang.
- Pencatatan barang masuk gudang.
- Pencarian status dan riwayat pelacakan.
- Integrasi API operasional.

Ketersediaan dihitung dengan rumus:

```text
Ketersediaan = (Total menit periode - Menit gangguan tidak terjadwal) / Total menit periode × 100%
```

Gangguan berikut tidak dihitung sebagai downtime:

- Pemeliharaan terjadwal dalam batas yang disepakati.
- Gangguan sistem eksternal di luar kendali sistem.
- Gangguan akibat tindakan pengguna yang tidak sah.
- Keadaan kahar yang disepakati dalam SLA.

Sistem wajib:

- Mencegah kehilangan transaksi saat terjadi kegagalan parsial.
- Menyimpan perubahan status secara atomik.
- Mendukung retry aman untuk operasi integrasi.
- Menggunakan idempotency key untuk permintaan pembuatan atau pembaruan transaksi yang dapat dikirim ulang.
- Menolak transisi status tidak valid.
- Menyimpan riwayat status tanpa menimpa data historis.
- Menampilkan waktu pembaruan terakhir jika sumber eksternal terlambat atau tidak tersedia.

### 2. Performa

Target diukur pada beban normal dan tidak mencakup latensi sistem eksternal, kecuali dinyatakan lain.

| Operasi                                       |  Target P95 |  Target P99 |
| --------------------------------------------- | ----------: | ----------: |
| Membuka halaman utama                         |   ≤ 2 detik |   ≤ 4 detik |
| Membuka detail Purchase Order                 | ≤ 1,5 detik |   ≤ 3 detik |
| Mencari PO, shipment, kontainer, atau dokumen |   ≤ 2 detik |   ≤ 4 detik |
| Menyimpan transaksi                           |   ≤ 2 detik |   ≤ 5 detik |
| Memuat timeline pelacakan                     |   ≤ 2 detik |   ≤ 4 detik |
| Memuat daftar dengan filter dan paginasi      |   ≤ 2 detik |   ≤ 4 detik |
| Ekspor laporan hingga 10.000 baris            |  ≤ 30 detik |  ≤ 60 detik |
| Respons API baca                              |    ≤ 500 ms | ≤ 1,5 detik |
| Respons API tulis                             |   ≤ 1 detik |   ≤ 3 detik |
| Penerimaan webhook                            |   ≤ 1 detik |   ≤ 2 detik |

Ketentuan performa:

- Daftar wajib memakai paginasi sisi server.
- Pencarian umum wajib mendukung nomor PO, nomor invoice, nomor kontainer, nomor Bill of Lading, nomor Air Waybill, dan referensi kepabeanan.
- Filter umum wajib mencakup status, pemasok, negara asal atau tujuan, pelabuhan, gudang, serta rentang tanggal.
- Operasi lebih dari 10 detik wajib berjalan sebagai proses latar belakang.
- Proses latar belakang wajib menampilkan status `queued`, `processing`, `completed`, atau `failed`.
- Antarmuka tidak boleh terblokir selama unggah, ekspor, atau sinkronisasi data.
- Waktu respons API wajib diukur pada sisi server, tidak termasuk waktu jaringan pengguna.
- Penurunan performa sistem eksternal tidak boleh menghabiskan seluruh kapasitas worker atau koneksi sistem.

### 3. Kapasitas

Kapasitas awal minimum:

| Objek atau Beban         |                                  Kapasitas |
| ------------------------ | -----------------------------------------: |
| Pengguna terdaftar       |                                      5.000 |
| Pengguna aktif bersamaan |                                        500 |
| Purchase Order baru      |                            10.000 per hari |
| Shipment baru            |                             5.000 per hari |
| Item PO                  |                           500.000 per hari |
| Peristiwa pelacakan      |                         2.000.000 per hari |
| Dokumen baru             |                           100.000 per hari |
| Permintaan API rata-rata |                   300 permintaan per detik |
| Permintaan API puncak    | 1.000 permintaan per detik selama 15 menit |
| Webhook masuk puncak     |                              500 per detik |
| Data transaksi aktif     |       Minimum 5 tahun tanpa migrasi manual |

Sistem wajib mempertahankan target performa pada:

- Beban normal sampai 60% kapasitas terpasang.
- Beban puncak sampai 80% kapasitas terpasang.
- Lonjakan dua kali beban rata-rata selama minimum 15 menit.
- Pertumbuhan volume data minimum 50% per tahun selama tiga tahun.

Ambang kapasitas:

- Peringatan saat penggunaan CPU, memori, penyimpanan, koneksi DB, atau antrean mencapai 70%.
- Peringatan kritis saat penggunaan mencapai 85%.
- Rencana penambahan kapasitas wajib dijalankan sebelum penggunaan berkelanjutan mencapai 80%.

### 4. Skalabilitas

Sistem wajib:

- Mendukung penambahan instance layanan secara horizontal tanpa perubahan aplikasi klien.
- Menjaga layanan aplikasi tetap stateless jika tidak membutuhkan state lokal.
- Menyimpan sesi, antrean, berkas, dan state bersama pada layanan terpusat.
- Memisahkan proses interaktif dari proses berat seperti ekspor, impor massal, rekonsiliasi, dan sinkronisasi.
- Mendukung penskalaan worker berdasarkan panjang antrean dan waktu tunggu.
- Mendukung indeks, partisi, atau pengarsipan data saat volume tabel mengganggu target performa.
- Menggunakan cache hanya untuk data yang aman menjadi usang dalam batas waktu yang ditentukan.
- Melakukan invalidasi cache saat data operasional berubah.
- Menyediakan backpressure saat sistem eksternal atau worker tidak mampu mengikuti laju pesan.
- Menerapkan rate limit per klien API agar satu integrasi tidak menghabiskan kapasitas bersama.

Penskalaan tidak boleh:

- Menghasilkan pemrosesan ganda tanpa deteksi.
- Mengubah urutan peristiwa untuk objek yang sama.
- Menghilangkan audit trail.
- Memerlukan downtime untuk penambahan instance layanan stateless.

### 5. Observability

Semua lingkungan produksi wajib memiliki log, metrik, trace, dashboard, dan alert terpusat.

#### 5.1 Logging

Setiap log wajib memuat bila tersedia:

- Timestamp UTC berformat ISO 8601.
- Tingkat log.
- Nama layanan dan versi rilis.
- Environment.
- Correlation ID.
- Trace ID.
- Request ID.
- ID pengguna atau ID klien sistem.
- ID PO, shipment, kontainer, atau dokumen terkait.
- Nama operasi.
- Hasil operasi.
- Kode error.

Log dilarang memuat:

- Kata sandi.
- Token akses atau token refresh.
- Secret API.
- Nomor kartu pembayaran.
- Isi lengkap dokumen sensitif.
- Data pribadi yang tidak dibutuhkan untuk diagnosis.

#### 5.2 Metrik

Metrik minimum:

- Availability dan error rate.
- Latensi P50, P95, dan P99.
- Throughput per endpoint dan integrasi.
- Jumlah transaksi berhasil, gagal, dan retry.
- Panjang antrean dan umur pesan tertua.
- Waktu sinkronisasi terakhir per sumber.
- Jumlah webhook diterima, ditolak, duplikat, dan gagal.
- Penggunaan CPU, memori, penyimpanan, dan koneksi DB.
- Rasio cache hit.
- Jumlah proses latar belakang per status.
- Lag replikasi dan status backup.
- Jumlah PO atau shipment yang tidak berubah melewati batas waktu operasional.

#### 5.3 Distributed Tracing

- Trace wajib melintasi API gateway, layanan aplikasi, worker, antrean, DB, dan integrasi eksternal jika didukung.
- Sampling trace minimum 10% untuk permintaan berhasil.
- Sampling trace 100% untuk error dan permintaan lambat.
- Correlation ID wajib diteruskan ke semua layanan internal.

#### 5.4 Alert

| Kondisi                                       | Prioritas |  Waktu Respons |
| --------------------------------------------- | --------- | -------------: |
| Layanan inti tidak tersedia                   | Kritis    |     ≤ 15 menit |
| Error rate > 5% selama 5 menit                | Kritis    |     ≤ 15 menit |
| P95 melebihi target selama 15 menit           | Tinggi    |     ≤ 30 menit |
| Antrean tertunda > 15 menit                   | Tinggi    |     ≤ 30 menit |
| Sinkronisasi sumber utama tertunda > 30 menit | Tinggi    |     ≤ 30 menit |
| Kapasitas > 85% selama 15 menit               | Tinggi    |     ≤ 30 menit |
| Backup gagal                                  | Kritis    |     ≤ 15 menit |
| Sertifikat kedaluwarsa dalam < 14 hari        | Tinggi    | ≤ 1 hari kerja |

Alert wajib:

- Dapat ditindaklanjuti.
- Menyebut layanan, environment, gejala, dampak, dan tautan runbook.
- Menghindari notifikasi berulang untuk insiden sama.
- Memiliki jalur eskalasi dan petugas piket.
- Ditutup hanya setelah kondisi pulih dan diverifikasi.

### 6. Aksesibilitas

Antarmuka web wajib memenuhi WCAG 2.1 tingkat AA.

Persyaratan minimum:

- Seluruh fungsi utama dapat digunakan dengan keyboard.
- Fokus keyboard terlihat jelas dan mengikuti urutan logis.
- Setiap input memiliki label programatik.
- Pesan error menjelaskan masalah dan cara memperbaikinya.
- Status tidak disampaikan hanya melalui warna.
- Kontras teks dan komponen memenuhi batas WCAG AA.
- Tabel memiliki header, caption, dan hubungan kolom yang dapat dibaca pembaca layar.
- Dialog mengunci fokus secara benar dan mengembalikan fokus saat ditutup.
- Perubahan status dinamis penting diumumkan melalui mekanisme aksesibilitas.
- Target sentuh minimum 44 × 44 piksel untuk fungsi utama.
- Pembesaran tampilan sampai 200% tidak menghilangkan fungsi atau informasi.
- Animasi non-esensial mengikuti preferensi `prefers-reduced-motion`.
- Dokumen yang dibuat sistem wajib memakai struktur judul, tabel, dan teks alternatif bila format mendukung.
- Bahasa utama halaman wajib ditetapkan sebagai Bahasa Indonesia.
- Format tanggal, waktu, dan angka wajib tetap dapat dipahami tanpa bergantung pada posisi visual.

Pengujian aksesibilitas wajib mencakup:

- Pemeriksaan otomatis pada pipeline.
- Uji keyboard manual.
- Uji pembaca layar pada alur utama.
- Uji kontras.
- Uji pembesaran 200%.

### 7. Kompatibilitas Perangkat dan Peramban

#### 7.1 Peramban Desktop

Sistem mendukung dua versi mayor terbaru:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari.

Resolusi minimum: `1366 × 768`.

#### 7.2 Perangkat Bergerak

Sistem mendukung:

- Android 10 atau lebih baru.
- iOS 15 atau lebih baru.
- Chrome Mobile dua versi mayor terbaru.
- Safari Mobile dua versi mayor terbaru.
- Lebar viewport minimum 360 piksel.

Fungsi bergerak minimum:

- Melihat daftar dan detail.
- Mencari PO, shipment, dan kontainer.
- Memperbarui status sesuai hak akses.
- Mengunggah foto atau dokumen.
- Memindai barcode atau QR code jika izin perangkat tersedia.
- Mengonfirmasi penerimaan barang.

#### 7.3 Batas Dukungan

- Internet Explorer tidak didukung.
- JavaScript wajib aktif.
- Mode offline penuh tidak diwajibkan.
- Gangguan jaringan wajib menampilkan status jelas dan tidak boleh menyebabkan transaksi ganda.
- Antarmuka wajib responsif tanpa scroll horizontal pada halaman utama, kecuali tabel lebar dengan kontainer scroll yang jelas.
- Fitur kamera, pemindai, dan unggah berkas wajib memiliki fallback manual.

### 8. RPO dan RTO

| Komponen              |        RPO |      RTO |
| --------------------- | ---------: | -------: |
| Data transaksi inti   | ≤ 15 menit |  ≤ 2 jam |
| Audit trail           | ≤ 15 menit |  ≤ 2 jam |
| Dokumen dan lampiran  |    ≤ 1 jam |  ≤ 4 jam |
| Konfigurasi aplikasi  |   ≤ 24 jam |  ≤ 4 jam |
| Data analitik turunan |   ≤ 24 jam | ≤ 24 jam |
| Log observability     |    ≤ 1 jam |  ≤ 8 jam |

Ketentuan pemulihan:

- Backup data transaksi wajib terenkripsi saat tersimpan dan dikirim.
- Backup wajib disimpan pada lokasi atau failure domain berbeda.
- Backup penuh dilakukan minimum setiap hari.
- Backup inkremental atau point-in-time recovery berjalan sesuai target RPO.
- Pemulihan backup wajib diuji minimum setiap kuartal.
- Uji disaster recovery menyeluruh wajib dilakukan minimum dua kali per tahun.
- Hasil uji wajib mencatat durasi, kehilangan data, kegagalan langkah, dan tindakan perbaikan.
- Runbook pemulihan wajib mencakup DB, penyimpanan berkas, antrean, secret, DNS, dan integrasi.
- Sistem wajib memverifikasi integritas data setelah pemulihan sebelum layanan dibuka kembali.
- Kegagalan backup wajib menghasilkan alert kritis.

### 9. Retensi Data

| Jenis Data                                 |                                  Retensi Minimum |
| ------------------------------------------ | -----------------------------------------------: |
| Purchase Order dan perubahan               |               10 tahun setelah transaksi selesai |
| Data shipment dan kontainer                |               10 tahun setelah transaksi selesai |
| Dokumen kepabeanan                         | 10 tahun atau mengikuti regulasi yang lebih lama |
| Dokumen komersial dan pengiriman           |                                         10 tahun |
| Penerimaan dan barang masuk gudang         |                                         10 tahun |
| Audit trail                                |                                         10 tahun |
| Bukti persetujuan                          |                                         10 tahun |
| Log aplikasi operasional                   |                     90 hari aktif, 1 tahun arsip |
| Log keamanan dan akses                     |                     1 tahun aktif, 5 tahun arsip |
| Trace terdistribusi                        |                                          30 hari |
| Metrik agregat                             |                                         13 bulan |
| Data ekspor sementara                      |                                  Maksimum 24 jam |
| Berkas unggahan gagal atau tidak terhubung |                                  Maksimum 7 hari |
| Backup                                     |                 35 hari harian, 12 bulan bulanan |

Ketentuan retensi:

- Retensi mengikuti regulasi kepabeanan, perpajakan, perdagangan, dan perlindungan data yang berlaku.
- Aturan regulasi yang lebih lama mengalahkan target internal.
- Data dalam legal hold tidak boleh dihapus sampai legal hold dicabut.
- Penghapusan wajib mencakup data utama, indeks pencarian, cache, replika, dan salinan turunan yang dapat dikendalikan.
- Penghapusan backup mengikuti siklus kedaluwarsa backup.
- Proses penghapusan wajib tercatat dalam audit trail.
- Data arsip wajib tetap dapat dicari berdasarkan nomor referensi utama.
- Pemulihan data arsip wajib selesai maksimum 1 hari kerja.
- Data pribadi wajib diminimalkan dan dihapus atau dianonimkan saat dasar pemrosesan berakhir, kecuali diwajibkan regulasi.

### 10. Batas Ukuran Berkas

| Jenis Berkas                      | Format               | Batas per Berkas |
| --------------------------------- | -------------------- | ---------------: |
| Dokumen PO, invoice, packing list | PDF                  |            25 MB |
| Dokumen kepabeanan                | PDF                  |            50 MB |
| Spreadsheet impor data            | XLSX, CSV            |            20 MB |
| Foto barang atau kerusakan        | JPG, JPEG, PNG, WebP |            15 MB |
| Arsip dokumen                     | ZIP                  |           100 MB |
| Dokumen teks                      | TXT                  |             5 MB |

Batas tambahan:

- Maksimum 20 berkas per unggahan.
- Maksimum total 200 MB per permintaan.
- Maksimum 500 lampiran per PO atau shipment.
- Nama berkas maksimum 255 karakter.
- Berkas kosong ditolak.
- Ekstensi dan MIME type wajib cocok.
- Berkas terenkripsi atau dilindungi kata sandi ditolak jika tidak dapat dipindai.
- Arsip bertingkat dan arsip yang berisi executable ditolak.
- Rasio ekstraksi arsip wajib dibatasi untuk mencegah decompression bomb.
- Semua berkas wajib dipindai terhadap malware sebelum tersedia bagi pengguna lain.
- Berkas dalam proses pemindaian wajib berstatus `processing`.
- Berkas berbahaya wajib dikarantina, tidak dapat diunduh, dan menghasilkan alert keamanan.
- Unggahan besar wajib mendukung multipart upload atau resumable upload.
- Kegagalan unggah wajib dapat diulang tanpa membuat lampiran ganda.
- Sistem wajib menghitung checksum untuk verifikasi integritas dan deteksi duplikasi.
- Pratinjau berkas tidak boleh mengeksekusi script, macro, atau konten aktif.

### 11. Zona Waktu dan Format Data

- Timestamp disimpan dalam UTC.
- Antarmuka menampilkan waktu sesuai zona waktu pengguna.
- Timestamp integrasi memakai ISO 8601 dan menyertakan offset.
- Presisi minimum timestamp: milidetik.
- Urutan peristiwa ditentukan oleh waktu sumber, waktu penerimaan, dan sequence number jika tersedia.
- Mata uang disimpan bersama kode ISO 4217.
- Negara disimpan memakai kode ISO 3166-1 alpha-2.
- Satuan ukuran memakai kode standar yang disepakati.
- Nomor referensi bisnis disimpan sebagai string agar nol awal tidak hilang.
- Ekspor data wajib menyertakan zona waktu dan format tanggal secara eksplisit.

### 12. Kriteria Verifikasi

Kebutuhan nonfungsional dinyatakan terpenuhi jika:

1. Uji beban membuktikan target performa pada kapasitas normal dan puncak.
2. Uji soak minimum 8 jam tidak menunjukkan kebocoran memori, penumpukan antrean, atau degradasi berkelanjutan.
3. Uji failover memenuhi target RPO dan RTO.
4. Pemulihan backup berhasil dan integritas data terverifikasi.
5. Dashboard dan alert mencakup semua indikator wajib.
6. Audit aksesibilitas tidak menemukan pelanggaran kritis atau tinggi.
7. Uji peramban dan perangkat mencakup seluruh kombinasi yang didukung.
8. Uji unggah memverifikasi batas ukuran, format, malware, duplikasi, dan kegagalan jaringan.
9. Uji retensi membuktikan pengarsipan, legal hold, dan penghapusan berjalan sesuai kebijakan.
10. Hasil pengujian tersimpan sebagai bukti penerimaan rilis.

## Desain Antarmuka

### Prinsip Desain

Antarmuka mendukung alur utama:

1. Purchase Order dibuat.
2. Shipment direncanakan dan diberangkatkan.
3. Barang tiba di pelabuhan atau bandara.
4. Dokumen dan proses kepabeanan diselesaikan.
5. Barang dikirim ke gudang.
6. Gudang menerima dan memverifikasi barang.
7. Barang tercatat masuk stok.

Prinsip utama:

- **Status cepat terbaca:** gunakan label teks dan warna konsisten. Warna bukan satu-satunya pembeda.
- **Informasi penting lebih dulu:** status, keterlambatan, ETA, exception, dan tindakan tampil sebelum detail pendukung.
- **Drill-down bertahap:** dashboard menuju daftar, lalu detail PO atau shipment.
- **Tindakan sesuai peran:** tombol hanya muncul jika pengguna punya izin.
- **Jejak audit jelas:** perubahan status, dokumen, dan data penting mencatat waktu serta pengguna.
- **Responsif:** fungsi inti tetap tersedia pada desktop, tablet, dan mobile.
- **Aksesibel:** navigasi keyboard, fokus terlihat, label formulir eksplisit, kontras sesuai WCAG 2.1 AA.

### Struktur Navigasi

Navigasi utama:

- Dashboard
- Purchase Order
- Shipment
- Exception Queue
- Penerimaan Gudang
- Dokumen
- Laporan
- Admin

Bagian atas halaman memuat:

- Pencarian global
- Filter organisasi atau perusahaan
- Notifikasi
- Pemilih bahasa dan zona waktu bila didukung
- Profil pengguna
- Tombol keluar

Pencarian global menerima:

- Nomor PO
- Nomor shipment
- Nomor kontainer
- Bill of Lading
- Air Waybill
- Nomor invoice
- Nomor dokumen kepabeanan
- SKU atau nama barang

Hasil pencarian dikelompokkan berdasarkan jenis entitas. Setiap hasil menampilkan status, pihak terkait, dan tanggal terakhir diperbarui.

### Pola Komponen Umum

#### Status

Setiap status memakai:

- Label teks
- Ikon
- Warna
- Tooltip atau penjelasan singkat

Contoh status:

| Tahap      | Status                                                     |
| ---------- | ---------------------------------------------------------- |
| PO         | Draft, Menunggu Persetujuan, Disetujui, Dibatalkan         |
| Shipment   | Direncanakan, Booking, Berangkat, Dalam Perjalanan, Tiba   |
| Kepabeanan | Belum Diproses, Dokumen Kurang, Dalam Pemeriksaan, Selesai |
| Gudang     | Menunggu Penerimaan, Diterima Sebagian, Diterima, Ditolak  |
| Exception  | Baru, Ditugaskan, Dalam Penanganan, Selesai                |

#### Filter dan Tabel

Daftar data menyediakan:

- Pencarian lokal
- Filter status
- Filter rentang tanggal
- Filter pemasok
- Filter negara asal atau tujuan
- Filter moda transportasi
- Filter pemilik atau penanggung jawab
- Pengurutan kolom
- Pagination
- Pilihan jumlah baris
- Simpan tampilan filter
- Ekspor sesuai izin

Filter aktif tampil sebagai chip dan dapat dihapus satu per satu. Tombol **Reset Filter** mengembalikan kondisi awal.

Tabel mendukung:

- Header tetap saat menggulir
- Pemilihan beberapa baris untuk tindakan massal yang aman
- Kolom yang dapat diatur
- Tautan langsung ke detail
- Indikator data terlambat atau perlu tindakan
- Tampilan ringkas pada layar kecil

Tindakan massal tidak tersedia untuk perubahan berisiko tinggi tanpa konfirmasi dan validasi izin.

### Halaman Login

#### Tujuan

Mengautentikasi pengguna sebelum mengakses data operasional.

#### Elemen

- Logo dan nama sistem
- Input email atau username
- Input kata sandi
- Tombol tampilkan atau sembunyikan kata sandi
- Opsi **Ingat Saya** jika kebijakan keamanan mengizinkan
- Tombol **Masuk**
- Tautan **Lupa Kata Sandi**
- Tombol SSO jika organisasi memakai penyedia identitas
- Informasi bantuan dan kontak administrator
- Informasi versi aplikasi pada footer

#### Validasi

- Input wajib ditandai jelas.
- Format email divalidasi di sisi klien dan server.
- Pesan autentikasi tidak mengungkap apakah akun terdaftar.
- Percobaan gagal mengikuti kebijakan rate limit dan penguncian akun.
- Sesi kedaluwarsa mengarahkan kembali ke login dengan pesan aman.

#### States

- **Loading:** tombol dinonaktifkan, indikator proses tampil, pengiriman ulang dicegah.
- **Error:** pesan umum seperti `Email atau kata sandi salah`.
- **Permission-denied:** akun valid tetapi tidak punya akses menampilkan instruksi menghubungi administrator.
- **Mobile:** formulir satu kolom, target sentuh minimal 44 × 44 piksel, keyboard sesuai tipe input.

### Dashboard

#### Tujuan

Memberi ringkasan kondisi operasional dan prioritas tindakan.

#### Ringkasan KPI

- PO aktif
- Shipment aktif
- Shipment terlambat
- Barang dalam proses kepabeanan
- Dokumen belum lengkap
- Exception terbuka
- Penerimaan gudang tertunda
- Nilai barang dalam perjalanan
- Persentase pengiriman tepat waktu

Setiap kartu KPI memuat:

- Nilai saat ini
- Perubahan terhadap periode sebelumnya
- Batas waktu data terakhir diperbarui
- Tautan ke daftar terfilter

#### Widget

- Shipment berdasarkan tahap
- PO berdasarkan status
- Shipment berdasarkan moda
- Perkiraan kedatangan tujuh atau tiga puluh hari
- Exception berdasarkan tingkat keparahan
- Kepabeanan berdasarkan status
- Aktivitas terbaru
- Peta shipment opsional
- Daftar tindakan yang membutuhkan perhatian pengguna

Dashboard dapat difilter berdasarkan:

- Perusahaan
- Unit bisnis
- Negara
- Pemasok
- Gudang
- Moda
- Rentang tanggal

Filter dashboard berlaku pada seluruh widget. Pilihan disimpan per pengguna jika diizinkan.

#### States

- **Empty:** tampilkan pesan `Belum ada data operasional` dan tindakan membuat PO atau mengubah filter.
- **Loading:** gunakan skeleton per kartu dan widget. Hindari spinner satu halaman.
- **Error:** widget gagal menampilkan pesan lokal dan tombol **Coba Lagi**. Widget lain tetap berfungsi.
- **Permission-denied:** KPI sensitif, seperti nilai barang, disembunyikan tanpa meninggalkan ruang kosong.
- **Mobile:** kartu ditumpuk, grafik diringkas, tabel berubah menjadi daftar kartu, filter masuk panel bawah.

### Daftar Purchase Order

#### Kolom Utama

- Nomor PO
- Pemasok
- Perusahaan pembeli
- Tanggal PO
- Nilai dan mata uang
- Jumlah item
- Status persetujuan
- Status fulfillment
- Shipment terkait
- Estimasi kedatangan
- Pemilik
- Pembaruan terakhir

#### Tindakan

- Buat PO
- Lihat detail
- Edit PO sesuai status dan izin
- Ajukan persetujuan
- Setujui atau tolak
- Batalkan
- Hubungkan ke shipment
- Unggah dokumen
- Ekspor daftar

Pembatalan memerlukan alasan dan konfirmasi. PO yang sudah memiliki penerimaan tidak dapat dihapus; gunakan status pembatalan untuk menjaga audit trail.

#### Tampilan Detail PO

Header menampilkan:

- Nomor PO
- Status
- Pemasok
- Nilai total
- Tanggal PO
- Pemilik
- Tindakan utama

Tab detail:

- Ringkasan
- Item
- Shipment
- Dokumen
- Timeline
- Exception
- Audit Log

Daftar item memuat SKU, deskripsi, HS code, jumlah dipesan, jumlah dikirim, jumlah diterima, satuan, harga, dan negara asal.

### Daftar Shipment

#### Kolom Utama

- Nomor shipment
- Referensi PO
- Moda transportasi
- Carrier atau forwarder
- Nomor kontainer, Bill of Lading, atau Air Waybill
- Lokasi asal
- Lokasi tujuan
- ETD
- ETA
- Status
- Status kepabeanan
- Jumlah exception
- Pembaruan terakhir

#### Tindakan

- Buat shipment
- Hubungkan PO
- Perbarui jadwal
- Tambah milestone
- Unggah dokumen
- Laporkan exception
- Tetapkan penanggung jawab
- Ekspor data

Shipment terlambat menampilkan selisih hari terhadap ETA atau milestone target. Perubahan ETA menampilkan nilai lama, nilai baru, sumber data, dan waktu pembaruan.

### Detail Shipment dan Timeline

#### Header

Header detail menampilkan:

- Nomor shipment
- Status terkini
- Moda transportasi
- Carrier atau forwarder
- Asal dan tujuan
- ETD dan ETA
- Keterlambatan
- Status kepabeanan
- Penanggung jawab
- Tindakan utama

#### Timeline

Timeline menjadi tampilan utama perjalanan barang. Setiap milestone memuat:

- Nama milestone
- Status
- Lokasi
- Waktu rencana
- Waktu aktual
- Sumber data
- Catatan
- Dokumen terkait
- Pengguna atau sistem pembaru

Contoh milestone:

1. PO disetujui
2. Booking dikonfirmasi
3. Barang siap diambil
4. Barang diambil
5. Gate-in
6. Kapal atau pesawat berangkat
7. Transshipment
8. Kapal atau pesawat tiba
9. Dokumen kepabeanan diajukan
10. Pemeriksaan kepabeanan
11. Customs clearance selesai
12. Barang keluar pelabuhan atau bandara
13. Barang tiba di gudang
14. Penerimaan selesai
15. Barang masuk stok

Milestone memakai tiga waktu:

- **Rencana:** target awal.
- **Estimasi:** prediksi terbaru.
- **Aktual:** waktu kejadian terkonfirmasi.

Keterlambatan ditandai pada milestone terdampak. Alasan perubahan tersedia melalui tooltip atau panel detail.

#### Tab Detail Shipment

- Ringkasan
- Timeline
- Item
- PO Terkait
- Kepabeanan
- Dokumen
- Peta
- Exception
- Audit Log

#### States

- **Empty:** timeline menampilkan milestone rencana walau belum ada kejadian aktual.
- **Loading:** skeleton untuk header dan milestone.
- **Error:** data gagal dimuat menampilkan waktu sinkronisasi terakhir jika cache tersedia.
- **Permission-denied:** nilai komersial dan dokumen sensitif disembunyikan per izin.
- **Mobile:** timeline vertikal satu kolom; tindakan sekunder masuk menu tambahan.

### Peta Shipment Opsional

Peta tidak wajib untuk alur inti. Tabel dan timeline tetap menjadi sumber informasi utama.

Peta menampilkan:

- Lokasi terakhir diketahui
- Rute asal ke tujuan
- Pelabuhan atau bandara transit
- Gudang tujuan
- Perkiraan posisi
- Timestamp posisi
- Sumber data
- Shipment terlambat atau bermasalah

Interaksi:

- Klik marker membuka ringkasan shipment.
- Cluster menggabungkan marker pada zoom rendah.
- Filter mengikuti filter dashboard atau daftar.
- Tombol **Lihat Detail** membuka halaman shipment.
- Legenda menjelaskan status dan kualitas posisi.

Posisi estimasi harus berlabel `Perkiraan`, bukan posisi aktual. Data lama menampilkan indikator stale beserta waktu pembaruan terakhir.

#### States

- **Empty:** tampilkan `Tidak ada shipment dengan data lokasi`.
- **Loading:** placeholder peta dan daftar shipment.
- **Error:** tampilkan daftar shipment sebagai fallback.
- **Permission-denied:** koordinat presisi disembunyikan; tampilkan lokasi tingkat kota atau pelabuhan jika diizinkan.
- **Mobile:** peta memakai tinggi terbatas dan dapat dialihkan ke daftar untuk mengurangi beban layar.

### Dokumen

#### Tujuan

Mengelola dokumen komersial, transportasi, kepabeanan, dan penerimaan.

#### Jenis Dokumen

- Purchase Order
- Commercial Invoice
- Packing List
- Bill of Lading
- Air Waybill
- Certificate of Origin
- Insurance Certificate
- Dokumen kepabeanan
- Delivery Order
- Surat Jalan
- Bukti Penerimaan Barang
- Foto pemeriksaan
- Dokumen pendukung lain

#### Daftar Dokumen

Kolom:

- Nama dokumen
- Jenis
- Nomor referensi
- PO atau shipment terkait
- Versi
- Status validasi
- Tanggal kedaluwarsa
- Pengunggah
- Waktu unggah
- Akses

Tindakan:

- Unggah
- Pratinjau
- Unduh
- Ganti versi
- Tandai valid atau tidak valid
- Hubungkan ke PO atau shipment
- Lihat riwayat versi
- Hapus sesuai kebijakan retensi dan izin

#### Unggah Dokumen

Formulir memuat:

- File
- Jenis dokumen
- Nomor referensi
- Tanggal dokumen
- Tanggal kedaluwarsa
- PO atau shipment terkait
- Catatan

Validasi mencakup ukuran file, tipe file, malware scan, duplikasi, dan field wajib. Dokumen baru tidak menggantikan versi lama tanpa jejak audit.

#### States

- **Empty:** tampilkan jenis dokumen yang dibutuhkan dan tombol **Unggah Dokumen**.
- **Loading:** tampilkan progres unggah per file.
- **Error:** kegagalan satu file tidak membatalkan file lain; sediakan **Coba Lagi**.
- **Permission-denied:** metadata boleh tampil tanpa tombol unduh jika pengguna tidak punya akses file.
- **Mobile:** unggah mendukung kamera dan file lokal; pratinjau menyesuaikan lebar layar.

### Exception Queue

#### Tujuan

Memusatkan masalah yang membutuhkan tindakan manusia.

#### Contoh Exception

- ETA melewati target
- Dokumen wajib belum tersedia
- Dokumen kedaluwarsa
- Data carrier tidak diperbarui
- Shipment tertahan di kepabeanan
- Jumlah diterima tidak sesuai
- Barang rusak
- HS code belum tersedia
- Nilai invoice tidak cocok
- PO belum disetujui tetapi shipment berjalan

#### Kolom

- ID exception
- Tingkat keparahan
- Jenis
- PO atau shipment
- Ringkasan
- Status
- Penanggung jawab
- Tenggat
- Umur exception
- Pembaruan terakhir

#### Tingkat Keparahan

- **Kritis:** menghentikan proses atau berisiko hukum, keamanan, atau kerugian besar.
- **Tinggi:** berpotensi menyebabkan keterlambatan atau biaya tambahan.
- **Sedang:** perlu tindakan tetapi tidak menghentikan proses.
- **Rendah:** informasi atau perbaikan nonmendesak.

#### Tindakan

- Tetapkan penanggung jawab
- Ubah prioritas
- Tambah komentar
- Hubungkan dokumen
- Tandai dalam penanganan
- Selesaikan
- Buka kembali
- Eskalasi

Penyelesaian exception memerlukan catatan resolusi. Exception otomatis hanya ditutup saat kondisi sumber sudah valid atau setelah konfirmasi pengguna sesuai aturan bisnis.

#### Tampilan Detail

Panel detail memuat:

- Ringkasan masalah
- Dampak
- Data pemicu
- Rekomendasi tindakan
- Pemilik
- Tenggat
- Komentar
- Riwayat perubahan
- Tautan ke entitas sumber

#### States

- **Empty:** tampilkan `Tidak ada exception aktif` dan waktu pemeriksaan terakhir.
- **Loading:** skeleton tabel dan jumlah per prioritas.
- **Error:** data lama diberi label dan tidak boleh dianggap kondisi terbaru.
- **Permission-denied:** pengguna hanya melihat exception dalam cakupan organisasi atau tugasnya.
- **Mobile:** daftar berbentuk kartu, diurutkan berdasarkan prioritas dan tenggat.

### Penerimaan Gudang

#### Daftar Kedatangan

Kolom:

- Nomor penerimaan
- Shipment
- PO
- Gudang
- Jadwal kedatangan
- Waktu tiba
- Pemasok
- Jumlah unit
- Status
- Selisih
- Petugas

Status:

- Dijadwalkan
- Tiba
- Dalam Pemeriksaan
- Diterima Sebagian
- Diterima
- Ditolak
- Selesai

#### Proses Penerimaan

1. Pilih shipment atau pindai barcode.
2. Verifikasi nomor kendaraan, kontainer, atau seal.
3. Konfirmasi waktu tiba.
4. Periksa dokumen.
5. Hitung barang per item.
6. Catat barang rusak, kurang, atau lebih.
7. Ambil foto bukti bila diperlukan.
8. Tentukan hasil penerimaan.
9. Minta konfirmasi petugas.
10. Kirim hasil ke sistem stok atau ERP.

Formulir item memuat:

- SKU
- Deskripsi
- Jumlah dikirim
- Jumlah diterima
- Jumlah rusak
- Jumlah ditolak
- Lot atau batch
- Nomor seri
- Tanggal kedaluwarsa
- Lokasi penyimpanan
- Catatan

Selisih jumlah otomatis membuat exception jika melewati toleransi. Penerimaan parsial tidak menutup shipment sebelum seluruh item selesai atau disetujui untuk ditutup.

#### Konfirmasi

Sebelum finalisasi, tampilkan ringkasan:

- Total item
- Jumlah sesuai
- Jumlah kurang
- Jumlah lebih
- Jumlah rusak
- Dokumen dan foto
- Exception yang akan dibuat

Finalisasi penerimaan bersifat terkendali. Koreksi setelah finalisasi membutuhkan izin khusus, alasan, dan audit log.

#### States

- **Empty:** tidak ada kedatangan menampilkan jadwal berikutnya.
- **Loading:** data item disimpan lokal sementara jika koneksi tidak stabil dan kebijakan perangkat mengizinkan.
- **Error:** kegagalan sinkronisasi tidak menghapus data input; tampilkan status belum tersinkron.
- **Permission-denied:** pengguna tanpa izin finalisasi hanya dapat menyimpan draft.
- **Mobile:** mode pemindaian menjadi tindakan utama; input angka memakai keypad numerik; tombol finalisasi tetap mudah dijangkau.

### Laporan

#### Laporan Standar

- Lead time PO sampai penerimaan
- Ketepatan waktu shipment
- Keterlambatan berdasarkan carrier
- Kinerja pemasok
- Durasi proses kepabeanan
- Exception berdasarkan jenis dan penyebab
- Biaya demurrage dan detention jika tersedia
- Selisih penerimaan
- Dokumen tidak lengkap atau kedaluwarsa
- Nilai barang dalam perjalanan
- Volume impor dan ekspor
- Audit aktivitas pengguna

#### Filter

- Rentang tanggal
- Perusahaan
- Unit bisnis
- Pemasok
- Carrier
- Forwarder
- Negara asal atau tujuan
- Pelabuhan atau bandara
- Gudang
- Moda
- Status

#### Penyajian

- Ringkasan KPI
- Grafik tren
- Grafik perbandingan
- Tabel detail
- Drill-down ke PO atau shipment
- Ekspor CSV atau XLSX
- Ekspor PDF untuk tampilan tetap
- Penjadwalan laporan jika fitur diperlukan

Setiap laporan menampilkan definisi metrik, zona waktu, mata uang, cakupan filter, dan waktu data diperbarui.

#### States

- **Empty:** tampilkan `Tidak ada data untuk filter terpilih`.
- **Loading:** progres tampil untuk laporan besar; pengguna dapat meninggalkan halaman jika proses berjalan di server.
- **Error:** jelaskan filter atau batas data yang menyebabkan kegagalan tanpa membuka detail internal.
- **Permission-denied:** agregasi dan ekspor mengikuti cakupan data pengguna.
- **Mobile:** grafik disederhanakan; tabel detail dapat digulir horizontal atau diunduh.

### Admin

#### Manajemen Pengguna

Fungsi:

- Tambah pengguna
- Aktifkan atau nonaktifkan pengguna
- Atur organisasi dan unit bisnis
- Tetapkan peran
- Reset autentikasi sesuai metode login
- Lihat aktivitas terakhir
- Cabut sesi aktif

#### Peran dan Izin

Contoh peran:

- Administrator Sistem
- Manajer Logistik
- Staf Procurement
- Staf EXIM
- Staf Kepabeanan
- Petugas Gudang
- Auditor
- Viewer
- Mitra Eksternal

Izin dikelompokkan berdasarkan tindakan:

- Lihat
- Buat
- Ubah
- Setujui
- Batalkan
- Unggah
- Unduh
- Finalisasi
- Ekspor
- Kelola pengguna
- Lihat nilai komersial
- Lihat audit log

Perubahan peran menampilkan dampak izin sebelum disimpan. Pengguna tidak boleh mencabut hak administrator terakhir.

#### Data Master

Admin dapat mengelola:

- Perusahaan
- Unit bisnis
- Pemasok
- Carrier
- Forwarder
- Pelabuhan
- Bandara
- Gudang
- Mata uang
- Incoterms
- Moda transportasi
- Jenis dokumen
- Jenis exception
- SLA
- Hari libur
- Toleransi penerimaan

#### Integrasi

Halaman integrasi menampilkan:

- Nama sistem
- Jenis integrasi
- Status koneksi
- Waktu sinkronisasi terakhir
- Rekor berhasil dan gagal
- Endpoint atau kanal tanpa menampilkan rahasia
- Tombol uji koneksi sesuai izin
- Log error yang sudah menyamarkan data sensitif

Rahasia API, token, dan kredensial tidak pernah ditampilkan penuh setelah disimpan.

#### Audit Log

Kolom:

- Waktu
- Pengguna atau sistem
- Tindakan
- Entitas
- Nilai sebelum
- Nilai sesudah
- Alamat IP bila diizinkan kebijakan
- Correlation ID
- Hasil

Audit log hanya baca, tidak dapat diubah melalui antarmuka.

### States Global

#### Empty State

Setiap empty state menjelaskan:

- Data yang belum tersedia
- Kemungkinan penyebab
- Filter aktif
- Tindakan berikutnya

Contoh:

> Belum ada shipment aktif. Buat shipment baru atau ubah filter tanggal.

Empty state tidak memakai ilustrasi yang menggeser tindakan utama ke bawah.

#### Loading State

- Skeleton dipakai untuk konten terstruktur.
- Spinner dipakai untuk tindakan singkat.
- Tombol yang sedang diproses dinonaktifkan.
- Tindakan ganda dicegah.
- Proses lebih dari beberapa detik menampilkan status atau progres.
- Data lama tetap tampil bila aman, dengan label `Sedang memperbarui`.

#### Error State

Pesan error memuat:

- Masalah yang terjadi
- Dampak terhadap tindakan pengguna
- Langkah pemulihan
- Reference ID jika tersedia

Contoh:

> Data shipment gagal diperbarui. Data terakhir dari 10:32 tetap ditampilkan. Coba lagi atau hubungi administrator dengan Reference ID `ERR-2025-00124`.

Pesan internal, stack trace, kredensial, dan detail infrastruktur tidak ditampilkan.

#### Permission-Denied State

- Jelaskan akses yang tidak tersedia.
- Jangan mengungkap data yang dilindungi.
- Sediakan tautan kembali.
- Sediakan mekanisme permintaan akses jika proses organisasi mendukung.
- Catat percobaan akses sensitif sesuai kebijakan audit.

Contoh:

> Anda tidak memiliki izin melihat nilai komersial shipment ini. Hubungi administrator untuk meminta peran yang sesuai.

#### Mobile State

- Navigasi utama memakai menu ringkas.
- Tindakan utama tetap terlihat.
- Tabel berubah menjadi kartu atau tampilan kolom prioritas.
- Filter dibuka melalui panel penuh atau bottom sheet.
- Timeline memakai susunan vertikal.
- Formulir memakai satu kolom.
- Target sentuh minimal 44 × 44 piksel.
- Dialog panjang berubah menjadi halaman penuh.
- Peta, grafik, dan pratinjau dokumen menyediakan alternatif daftar atau unduhan.
- Data penting tidak hanya tersedia melalui hover.
- Input gudang mendukung pemindaian kamera jika perangkat mengizinkan.

### Notifikasi

Kanal notifikasi:

- Dalam aplikasi
- Email
- Push mobile jika tersedia
- Integrasi pesan perusahaan jika disetujui

Pemicu utama:

- PO menunggu persetujuan
- ETA berubah
- Shipment terlambat
- Dokumen wajib belum tersedia
- Dokumen hampir kedaluwarsa
- Exception baru atau dieskalasi
- Customs clearance selesai
- Barang tiba di gudang
- Penerimaan memiliki selisih
- Integrasi gagal

Pengguna dapat mengatur kanal dan frekuensi untuk notifikasi nonkritis. Notifikasi kritis mengikuti kebijakan organisasi dan tidak dapat seluruhnya dinonaktifkan.

### Konfirmasi Tindakan Berisiko

Tindakan berikut memerlukan dialog konfirmasi:

- Membatalkan PO
- Menghapus atau mencabut dokumen
- Menutup exception
- Finalisasi penerimaan
- Mengubah hasil penerimaan final
- Menonaktifkan pengguna
- Mengubah peran administrator
- Menjalankan ulang sinkronisasi besar

Dialog menampilkan objek terdampak, konsekuensi, dan tindakan yang akan terjadi. Tindakan irreversible memakai label spesifik seperti **Batalkan PO**, bukan **OK**.

### Konsistensi Data dan Waktu

Semua tanggal dan waktu menampilkan:

- Zona waktu
- Format konsisten
- Nilai absolut
- Waktu relatif sebagai informasi tambahan

Contoh:

`15 Januari 2025, 14:30 WIB`  
`Diperbarui 12 menit lalu`

Nilai mata uang menampilkan kode ISO, misalnya `USD 12,500.00` atau `IDR 195.000.000`. Konversi mata uang harus menampilkan kurs dan tanggal kurs.

Data dari integrasi menampilkan:

- Sumber
- Waktu diterima
- Waktu kejadian
- Status sinkronisasi
- Indikator stale jika melewati batas pembaruan

### Aksesibilitas

- Semua input memiliki label.
- Error formulir terhubung ke field terkait.
- Urutan tab mengikuti urutan visual.
- Fokus kembali ke elemen pemicu setelah dialog ditutup.
- Dialog mengunci fokus selama terbuka.
- Grafik menyediakan ringkasan teks atau tabel.
- Ikon memiliki label aksesibel.
- Status tidak dibedakan hanya melalui warna.
- Zoom hingga 200% tidak menghilangkan fungsi utama.
- Konten dinamis diumumkan melalui live region bila relevan.
- Bahasa halaman dan perubahan bahasa ditandai untuk pembaca layar.

## SDLC dan Rencana Rilis

### 1. Tujuan

SDLC memastikan sistem dirilis bertahap, aman, teruji, dapat diaudit, dan dapat dipulihkan. Cakupan rilis meliputi alur:

1. Purchase Order dibuat.
2. Pengiriman dijadwalkan.
3. Barang diberangkatkan.
4. Dokumen pengiriman dan kepabeanan diproses.
5. Status impor atau ekspor diperbarui.
6. Barang diterima.
7. Barang masuk gudang.
8. Riwayat, dokumen, biaya, dan audit trail tersedia.

### 2. Prinsip Pelaksanaan

- Rilis bertahap. Hindari perpindahan seluruh operasi dalam satu waktu.
- Satu sumber status utama untuk setiap shipment.
- Setiap perubahan status memiliki waktu, pelaku, sumber, dan alasan.
- Data produksi tidak digunakan di luar produksi tanpa masking.
- Integrasi eksternal harus idempoten, dapat diulang, dan memiliki rekonsiliasi.
- Perubahan skema database harus kompatibel dengan versi aplikasi aktif.
- Fitur belum stabil dikendalikan melalui feature flag.
- Rilis produksi memerlukan bukti pengujian dan persetujuan pemilik proses.
- Rollback disiapkan sebelum deployment.
- Perbaikan kritis mengikuti jalur hotfix tanpa melewati pengujian minimum.

### 3. Tahapan SDLC

| Tahap           | Aktivitas utama                                                     | Hasil                                                       | Kriteria selesai                                                 |
| --------------- | ------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------- |
| Discovery       | Pemetaan proses, aktor, masalah, data, regulasi, dan integrasi      | Ruang lingkup, proses saat ini, proses target, backlog awal | Pemilik proses menyetujui ruang lingkup dan prioritas            |
| Desain          | Desain UX, domain, arsitektur, keamanan, data, API, dan operasional | Prototipe, spesifikasi, model data, kontrak API, ADR        | Desain kritis ditinjau tim produk, teknis, keamanan, dan operasi |
| Pembangunan MVP | Implementasi alur inti dan kontrol akses                            | Versi MVP siap integrasi                                    | Acceptance criteria prioritas MVP terpenuhi                      |
| Integrasi       | Integrasi ERP, WMS, penyedia logistik, kepabeanan, dan notifikasi   | Integrasi teruji beserta mekanisme retry dan rekonsiliasi   | Contract test dan skenario kegagalan lulus                       |
| Migrasi data    | Pemetaan, pembersihan, simulasi, dan pemuatan data                  | Dataset tervalidasi dan laporan rekonsiliasi                | Selisih berada dalam toleransi yang disetujui                    |
| Pengujian       | Unit, integrasi, end-to-end, keamanan, performa, dan pemulihan      | Laporan pengujian dan daftar defect                         | Tidak ada defect penghambat rilis                                |
| UAT             | Validasi proses bisnis oleh pengguna                                | Persetujuan UAT                                             | Skenario kritis lulus dan defect diterima pemilik proses         |
| Pilot           | Operasi terbatas pada rute, kantor, atau gudang terpilih            | Bukti kesiapan operasi                                      | Target stabilitas dan akurasi tercapai                           |
| Produksi        | Deployment dan cutover terkendali                                   | Sistem aktif                                                | Pemeriksaan pascarilis lulus                                     |
| Pelatihan       | Pelatihan pengguna, admin, support, dan operasi                     | Pengguna siap menjalankan proses                            | Peserta inti lulus simulasi                                      |
| Monitoring      | Pemantauan teknis dan bisnis                                        | Dashboard, alarm, dan laporan                               | Indikator utama terukur dan ditangani                            |
| Perbaikan       | Stabilization, post-implementation review, dan iterasi              | Backlog perbaikan terprioritas                              | Masalah utama memiliki pemilik dan target waktu                  |

### 4. Discovery

#### 4.1 Aktivitas

- Identifikasi pemangku kepentingan:
  - Procurement.
  - Ekspor-impor.
  - Logistik.
  - Freight forwarder.
  - PPJK atau customs broker.
  - Finance.
  - Warehouse.
  - Compliance.
  - IT operation.
  - Auditor.
- Petakan proses impor dan ekspor secara terpisah.
- Catat variasi proses berdasarkan negara, moda transportasi, Incoterms, tipe barang, dan gudang.
- Inventarisasi dokumen:
  - Purchase Order.
  - Commercial invoice.
  - Packing list.
  - Bill of Lading atau Air Waybill.
  - Certificate of Origin.
  - Pemberitahuan pabean.
  - Surat Persetujuan Pengeluaran Barang.
  - Delivery Order.
  - Proof of Delivery.
  - Goods Receipt.
- Identifikasi sumber data, pemilik data, frekuensi pembaruan, kualitas data, dan aturan retensi.
- Tentukan KPI awal:
  - Ketepatan ETA.
  - Lead time PO sampai gudang.
  - Lama proses kepabeanan.
  - Persentase shipment tanpa pembaruan status.
  - Persentase dokumen lengkap.
  - Selisih jumlah atau berat.
  - Biaya demurrage dan detention.
- Identifikasi kebutuhan audit, privasi, segregasi tugas, dan regulasi.
- Prioritaskan kebutuhan dengan kategori wajib, penting, dan lanjutan.

#### 4.2 Keluaran

- Process map kondisi saat ini dan target.
- Daftar aktor dan matriks tanggung jawab.
- Kamus status shipment.
- Daftar integrasi.
- Data inventory.
- Daftar risiko.
- Product backlog terurut.
- Definisi MVP.
- Baseline KPI.

### 5. Desain

#### 5.1 Desain Produk dan UX

Prototipe mencakup:

- Dashboard shipment.
- Detail PO dan shipment.
- Timeline status.
- Daftar tugas dan pengecualian.
- Unggah dan verifikasi dokumen.
- Proses customs clearance.
- Penerimaan barang.
- Goods receipt dan konfirmasi masuk gudang.
- Pencarian, filter, ekspor laporan, dan audit trail.
- Tampilan mobile untuk petugas penerimaan bila diperlukan.

Validasi desain menggunakan skenario nyata. Minimal satu pengguna dari procurement, logistik, ekspor-impor, dan gudang ikut meninjau.

#### 5.2 Desain Teknis

Dokumen desain minimal memuat:

- Batas domain dan kepemilikan data.
- Model entitas PO, shipment, container, package, item, customs declaration, document, event, receipt, dan warehouse entry.
- State machine status.
- Kontrak API dan event.
- Strategi autentikasi dan otorisasi.
- Matriks role dan permission.
- Audit logging.
- Idempotency untuk webhook dan proses sinkronisasi.
- Retry, dead-letter handling, dan rekonsiliasi.
- Retensi dan penghapusan data.
- Observability.
- Backup dan disaster recovery.
- Kapasitas dan target performa.
- Threat model.

Keputusan arsitektur penting dicatat dalam Architecture Decision Record. Perubahan kontrak API harus backward-compatible atau menggunakan versi baru.

### 6. Pembangunan MVP

#### 6.1 Cakupan MVP

MVP minimal menyediakan:

- Pembuatan atau sinkronisasi PO.
- Pembuatan shipment dari satu atau beberapa PO.
- Pengelolaan jadwal keberangkatan dan kedatangan.
- Timeline status shipment.
- Pengelolaan dokumen utama.
- Pencatatan milestone pengiriman.
- Pencatatan proses kepabeanan.
- Penerimaan barang.
- Konfirmasi barang masuk gudang.
- Notifikasi keterlambatan dan dokumen tidak lengkap.
- Pencarian dan laporan operasional dasar.
- Role-based access control.
- Audit trail.
- Dashboard operasional dasar.

Fitur lanjutan seperti prediksi ETA berbasis machine learning, optimasi rute, atau analitik biaya kompleks tidak masuk MVP. Tambahkan setelah data historis dan kebutuhan terukur.

#### 6.2 Pola Pengerjaan

- Pekerjaan dibagi menjadi increment kecil.
- Setiap backlog item memiliki acceptance criteria.
- Definition of Ready wajib sebelum pembangunan.
- Definition of Done wajib sebelum penutupan.
- Demo increment dilakukan rutin kepada pemilik proses.
- Risiko integrasi dan migrasi dikerjakan lebih awal.

#### 6.3 Definition of Ready

Backlog item siap dikerjakan jika:

- Tujuan bisnis jelas.
- Acceptance criteria dapat diuji.
- Desain atau aturan bisnis tersedia.
- Dependensi diketahui.
- Data contoh tersedia.
- Dampak keamanan dan audit dinilai.
- Estimasi dan pemilik pekerjaan tersedia.

#### 6.4 Definition of Done

Backlog item selesai jika:

- Kode selesai dan ditinjau.
- Pengujian otomatis lulus.
- Acceptance criteria lulus.
- Logging, metrik, dan error handling tersedia.
- Dokumentasi API atau operasi diperbarui.
- Perubahan skema memiliki rencana migrasi dan rollback.
- Tidak ada kerentanan kritis atau tinggi yang belum diterima resmi.
- Product Owner menerima hasil.

### 7. Integrasi

#### 7.1 Sistem Sasaran

Integrasi dapat mencakup:

- ERP untuk PO, vendor, invoice, dan referensi finansial.
- WMS untuk penerimaan dan penyimpanan.
- Transportation Management System.
- Freight forwarder dan carrier.
- Portal atau layanan kepabeanan.
- Master Data Management.
- Identity Provider.
- Email, SMS, atau kanal notifikasi perusahaan.
- Platform BI.

#### 7.2 Aturan Integrasi

- Gunakan API resmi bila tersedia.
- Gunakan batch file hanya jika API tidak tersedia.
- Setiap pesan memiliki correlation ID.
- Setiap operasi penulisan memiliki idempotency key atau aturan deduplikasi.
- Timestamp disimpan dengan zona waktu yang jelas; penyimpanan internal memakai UTC.
- Kegagalan sementara memakai retry dengan backoff.
- Kegagalan permanen masuk antrean penanganan atau dead-letter queue.
- Data masuk divalidasi sebelum mengubah status bisnis.
- Status eksternal dipetakan melalui tabel pemetaan terkendali.
- Rekonsiliasi terjadwal membandingkan data sumber dan sistem tracking.
- Kredensial disimpan dalam secret manager, bukan source code atau pipeline log.
- Timeout dan circuit breaker diterapkan pada dependensi sinkron yang kritis.

#### 7.3 Pengujian Integrasi

- Contract test untuk setiap endpoint atau format file.
- Test idempotensi.
- Test duplikasi dan pesan terlambat.
- Test data tidak valid.
- Test timeout, retry, dan pemulihan.
- Test perubahan status tidak berurutan.
- Test rekonsiliasi.
- Test rate limit.
- Test kegagalan sebagian.

### 8. Migrasi Data

#### 8.1 Ruang Lingkup

Data migrasi dapat mencakup:

- PO terbuka.
- Shipment aktif.
- Dokumen shipment aktif.
- Data container dan package.
- Status kepabeanan.
- Data penerimaan yang belum selesai.
- Master data yang belum tersedia melalui integrasi.
- Riwayat terbatas sesuai kebutuhan operasional dan audit.

Riwayat lama yang tidak dibutuhkan untuk operasi aktif tetap berada di sistem lama dalam mode baca atau arsip terkontrol.

#### 8.2 Tahapan Migrasi

1. Tetapkan sumber dan pemilik setiap data.
2. Buat pemetaan field, kode status, satuan, mata uang, dan zona waktu.
3. Profilkan kelengkapan, duplikasi, dan inkonsistensi.
4. Bersihkan data pada sumber bila memungkinkan.
5. Buat proses ekstraksi dan pemuatan yang dapat diulang.
6. Lakukan dry run pada environment non-produksi.
7. Validasi jumlah record, nilai agregat, relasi, dan sampel bisnis.
8. Ulangi sampai toleransi tercapai.
9. Bekukan perubahan sesuai cutover window.
10. Jalankan migrasi produksi.
11. Rekonsiliasi dan minta persetujuan pemilik data.
12. Simpan laporan migrasi dan bukti audit.

#### 8.3 Kontrol Migrasi

- Proses migrasi harus idempoten atau memiliki penanda batch.
- Data sensitif dimasking di environment non-produksi.
- File migrasi dienkripsi saat transit dan tersimpan.
- Akses migrasi dibatasi dan diaudit.
- Checksum atau kontrol jumlah digunakan untuk memastikan integritas.
- Record gagal dipisahkan tanpa menggagalkan seluruh batch bila aman.
- Tidak ada penghapusan data sumber sebelum retensi dan audit menyetujuinya.

#### 8.4 Toleransi Rekonsiliasi

- PO dan shipment aktif: 100% cocok.
- Relasi PO, shipment, item, dan container: 100% valid.
- Dokumen wajib shipment aktif: 100% teridentifikasi.
- Nilai kuantitas dan berat: sesuai aturan pembulatan yang disetujui.
- Record gagal: 0 untuk data kritis; record nonkritis memerlukan daftar pengecualian dan pemilik.

### 9. Strategi Pengujian

#### 9.1 Pengujian Minimum

| Jenis pengujian | Cakupan minimum                                               | Gerbang rilis                                              |
| --------------- | ------------------------------------------------------------- | ---------------------------------------------------------- |
| Unit            | Aturan status, validasi, kalkulasi, dan mapping               | Semua lulus                                                |
| Integrasi       | Database, queue, storage, API internal, dan layanan eksternal | Semua skenario kritis lulus                                |
| Contract        | API dan format pertukaran data                                | Tidak ada perubahan kontrak tak kompatibel                 |
| End-to-end      | PO sampai barang masuk gudang                                 | Semua happy path dan jalur kegagalan kritis lulus          |
| Regression      | Alur bisnis yang telah dirilis                                | Semua tes prioritas tinggi lulus                           |
| Security        | SAST, dependency scan, secret scan, DAST sesuai risiko        | Tidak ada temuan kritis atau tinggi tanpa penerimaan resmi |
| Performance     | Beban normal, puncak, dan batch                               | Target respons dan throughput tercapai                     |
| Resilience      | Timeout, retry, duplicate event, dan dependency failure       | Tidak ada kehilangan atau korupsi data                     |
| Backup/restore  | Pemulihan database dan dokumen                                | Restore tervalidasi                                        |
| Accessibility   | Navigasi keyboard, label, fokus, kontras                      | Alur utama dapat digunakan                                 |
| UAT             | Skenario bisnis nyata                                         | Persetujuan pemilik proses                                 |

#### 9.2 Target Kualitas

- Cakupan unit test untuk kode baru minimal 80% pada service layer dan aturan bisnis.
- Cakupan bukan pengganti pengujian perilaku.
- Semua bug severity kritis dan tinggi ditutup sebelum go-live.
- Bug severity sedang memerlukan workaround, pemilik, dan target perbaikan.
- Tidak ada data hilang pada test retry, duplikasi, atau deployment.
- Alur kritis memiliki automated regression test.
- Semua migrasi database diuji pada salinan data representatif.

#### 9.3 Data Uji

- Gunakan data sintetis atau data produksi yang telah dimasking.
- Sertakan variasi moda, mata uang, satuan, negara, Incoterms, dan zona waktu.
- Sertakan shipment parsial, split shipment, transshipment, dokumen terlambat, customs hold, dan penerimaan selisih.
- Larang penyimpanan kredensial atau dokumen produksi asli dalam repository.

### 10. User Acceptance Test

#### 10.1 Peserta

- Procurement.
- Tim ekspor-impor.
- Logistik.
- Warehouse.
- Finance bila data biaya atau invoice masuk cakupan.
- Compliance.
- Support atau operasi aplikasi.
- Perwakilan freight forwarder bila relevan.

#### 10.2 Skenario Wajib

- PO tunggal menjadi satu shipment.
- Beberapa PO menjadi satu shipment.
- Satu PO dibagi menjadi beberapa shipment.
- Perubahan jadwal keberangkatan dan ETA.
- Unggah dan koreksi dokumen.
- Customs hold dan release.
- Kedatangan parsial.
- Selisih jumlah, berat, atau kondisi barang.
- Penerimaan dan goods receipt.
- Kegagalan integrasi dan pemrosesan ulang.
- Pencarian audit trail.
- Pembatasan akses berdasarkan role dan unit.
- Laporan shipment terlambat dan dokumen tidak lengkap.

#### 10.3 Persetujuan UAT

UAT selesai jika:

- 100% skenario kritis lulus.
- Minimal 95% seluruh skenario lulus.
- Tidak ada defect kritis atau tinggi.
- Defect tersisa memiliki workaround dan persetujuan pemilik proses.
- Hasil rekonsiliasi diterima.
- Product Owner dan pemilik operasi menandatangani persetujuan.

### 11. Pilot

#### 11.1 Cakupan Pilot

Pilih cakupan dengan volume terkendali tetapi representatif, misalnya:

- Satu gudang.
- Satu kantor impor-ekspor.
- Satu atau dua freight forwarder.
- Satu moda transportasi.
- Sejumlah shipment aktif.
- Pengguna inti dari setiap fungsi.

Pilot berjalan minimal satu siklus shipment lengkap atau periode yang disepakati.

#### 11.2 Operasi Pilot

- Sistem lama tetap tersedia sesuai strategi coexistence.
- Input ganda hanya digunakan bila diperlukan untuk validasi dan memiliki batas waktu.
- Daily checkpoint dilakukan selama masa pilot.
- Incident dan feedback dicatat dalam backlog tunggal.
- Data sistem dibandingkan dengan sumber dan proses manual.
- Tim support siaga dengan jalur eskalasi jelas.

#### 11.3 Kriteria Kelulusan Pilot

- Tidak ada kehilangan atau korupsi data.
- Akurasi status shipment minimal 99%.
- Sinkronisasi data kritis minimal 99,5% berhasil dalam SLA.
- Semua shipment pilot dapat ditelusuri dari PO sampai gudang.
- Tidak ada insiden keamanan kritis atau tinggi.
- Pengguna dapat menyelesaikan tugas utama tanpa bantuan pengembang.
- Waktu respons dan stabilitas memenuhi target.
- Prosedur support, backup, restore, dan rollback telah diuji.
- Pemilik bisnis menyetujui perluasan produksi.

### 12. Environment

| Environment       | Fungsi                                               | Data                     | Akses                          |
| ----------------- | ---------------------------------------------------- | ------------------------ | ------------------------------ |
| Local             | Pengembangan individual                              | Sintetis                 | Developer                      |
| Development       | Integrasi perubahan harian                           | Sintetis                 | Tim pengembang                 |
| Test              | Pengujian integrasi dan otomatis                     | Sintetis atau masked     | QA dan developer               |
| UAT               | Validasi pengguna                                    | Representatif dan masked | Pengguna UAT, QA               |
| Staging           | Replika konfigurasi produksi untuk release candidate | Masked                   | Tim rilis dan operasi          |
| Production        | Operasi bisnis                                       | Data nyata               | Pengguna berwenang dan operasi |
| Disaster Recovery | Pemulihan layanan                                    | Replikasi terenkripsi    | Operasi terbatas               |

Aturan environment:

- Production terisolasi dari non-production.
- Kredensial, kunci enkripsi, database, storage, dan queue dipisah.
- Konfigurasi dikelola sebagai code atau parameter terversi.
- Deployment artifact sama dari test sampai production.
- Tidak ada build ulang khusus production.
- Akses memakai least privilege dan MFA untuk akses administratif.
- Akses production bersifat time-bound bila platform mendukung.
- Perubahan langsung di production dilarang, kecuali prosedur break-glass.
- Aktivitas break-glass wajib diaudit dan ditinjau setelah kejadian.
- Staging menyamai production pada versi runtime, topologi utama, dan konfigurasi kritis.

### 13. CI/CD

#### 13.1 Alur Continuous Integration

Setiap pull request menjalankan:

1. Format dan lint.
2. Build.
3. Unit test.
4. Static Application Security Testing.
5. Dependency vulnerability scan.
6. Secret scan.
7. License policy check bila diperlukan.
8. Migration validation.
9. Contract test untuk komponen terkait.
10. Pembuatan artifact immutable.

Merge diblokir jika pemeriksaan wajib gagal.

#### 13.2 Alur Continuous Delivery

1. Artifact ditandai dengan versi dan commit SHA.
2. Artifact dipromosikan ke environment berikutnya tanpa build ulang.
3. Deployment ke development dan test dapat otomatis.
4. Deployment ke UAT memerlukan persetujuan QA atau Product Owner.
5. Deployment ke staging memerlukan release candidate yang terkunci.
6. Deployment ke production memerlukan persetujuan bisnis dan operasi.
7. Smoke test otomatis berjalan setelah deployment.
8. Deployment gagal atau smoke test kritis gagal memicu rollback atau penghentian rollout.
9. Catatan rilis dan bukti pipeline disimpan.

#### 13.3 Strategi Deployment

Gunakan rolling deployment sebagai default. Gunakan blue-green atau canary untuk perubahan berisiko tinggi, perubahan integrasi utama, atau perubahan dengan dampak pengguna luas.

Feature flag digunakan untuk:

- Mengaktifkan fitur per kelompok pengguna.
- Memisahkan deployment dari aktivasi.
- Mematikan fitur bermasalah tanpa deployment ulang.

Feature flag tidak digunakan untuk menyembunyikan kode rusak. Flag sementara memiliki pemilik dan tanggal penghapusan.

### 14. Code Review dan Kontrol Perubahan

- Semua perubahan masuk melalui pull request.
- Minimal satu persetujuan reviewer untuk perubahan biasa.
- Minimal dua persetujuan untuk autentikasi, otorisasi, pembayaran, enkripsi, audit, migrasi data kritis, dan perubahan infrastruktur produksi.
- Penulis tidak boleh menyetujui perubahan sendiri.
- CODEOWNERS digunakan untuk area sensitif.
- Pull request harus kecil dan fokus.
- Reviewer memeriksa:
  - Kebenaran aturan bisnis.
  - Keamanan.
  - Penanganan error.
  - Idempotensi.
  - Dampak data dan migrasi.
  - Kompatibilitas API.
  - Logging tanpa data sensitif.
  - Test.
  - Dampak operasional dan rollback.
- Perubahan darurat tetap memerlukan review retrospektif maksimal satu hari kerja setelah deployment.
- Branch utama dilindungi.
- Force push dan penghapusan riwayat dilarang pada branch terlindungi.

### 15. Manajemen Rilis

#### 15.1 Klasifikasi Rilis

- **Patch:** perbaikan bug tanpa perubahan kontrak.
- **Minor:** fitur backward-compatible.
- **Major:** perubahan kontrak, proses, atau data yang memerlukan koordinasi khusus.
- **Hotfix:** perbaikan segera untuk insiden produksi kritis.

#### 15.2 Isi Release Candidate

- Daftar perubahan.
- Nomor versi dan commit.
- Hasil pengujian.
- Daftar migrasi database.
- Dampak integrasi.
- Known issues.
- Instruksi deployment.
- Smoke test.
- Rencana rollback.
- Kontak penanggung jawab.
- Catatan pengguna bila perilaku berubah.

#### 15.3 Jadwal Rilis

- Rilis rutin memakai kalender tetap.
- Hindari cutover dekat penutupan buku, hari libur, atau periode volume puncak.
- Freeze perubahan diberlakukan sebelum go-live.
- Hotfix hanya memuat perubahan minimum untuk memulihkan layanan.

### 16. Strategi Rollback

Rollback disiapkan untuk aplikasi, database, konfigurasi, dan integrasi.

#### 16.1 Pemicu Rollback

- Kegagalan login atau otorisasi luas.
- Kehilangan, korupsi, atau duplikasi data kritis.
- Alur PO sampai gudang tidak dapat diselesaikan.
- Error rate melewati ambang rilis.
- Latensi melewati target secara berkelanjutan.
- Integrasi kritis gagal tanpa mekanisme antrean aman.
- Smoke test kritis gagal.
- Insiden keamanan.
- Rekonsiliasi menunjukkan selisih di atas toleransi.

#### 16.2 Prosedur Rollback

1. Incident Commander menetapkan penghentian rollout atau rollback.
2. Nonaktifkan fitur baru melalui feature flag bila cukup.
3. Hentikan consumer atau job yang dapat memperburuk data.
4. Kembalikan aplikasi ke artifact stabil terakhir.
5. Pulihkan konfigurasi versi sebelumnya.
6. Jalankan langkah pemulihan data yang telah diuji.
7. Verifikasi integritas dan rekonsiliasi data.
8. Jalankan smoke test.
9. Buka kembali layanan secara bertahap.
10. Komunikasikan status kepada pengguna dan pemilik bisnis.
11. Lakukan post-incident review.

#### 16.3 Aturan Migrasi Database

- Utamakan pola expand-and-contract.
- Tambahkan struktur baru sebelum aplikasi menggunakannya.
- Pertahankan kompatibilitas dengan versi aplikasi sebelumnya selama rollout.
- Penghapusan kolom atau tabel dilakukan pada rilis terpisah setelah tidak digunakan.
- Migrasi destruktif memerlukan backup tervalidasi dan persetujuan khusus.
- Rollback aplikasi tidak boleh bergantung pada pengembalian skema yang berisiko kehilangan data.
- Backfill besar dijalankan bertahap dengan monitoring dan kemampuan pause.

### 17. Kriteria Go-Live

Go-live hanya dilakukan jika seluruh kriteria wajib terpenuhi.

#### 17.1 Produk dan Bisnis

- Ruang lingkup rilis disetujui.
- UAT ditandatangani.
- Proses operasional dan exception handling terdokumentasi.
- Data master siap.
- SOP dan matriks tanggung jawab tersedia.
- Pengguna inti telah dilatih.
- Known issues diterima pemilik bisnis.

#### 17.2 Teknis

- Semua pipeline wajib lulus.
- Tidak ada defect kritis atau tinggi.
- Performance test memenuhi target.
- Security test memenuhi gerbang rilis.
- Backup dan restore berhasil diuji.
- Disaster recovery memiliki RTO dan RPO yang disetujui.
- Monitoring, alert, dashboard, dan on-call aktif.
- Kapasitas memenuhi proyeksi volume puncak.
- Integrasi kritis lulus end-to-end.
- Deployment dan rollback telah diuji di staging.
- Runbook tersedia.

#### 17.3 Data

- Migrasi dry run berhasil.
- Rekonsiliasi memenuhi toleransi.
- Data kritis memiliki pemilik.
- Data tidak valid memiliki daftar pengecualian dan rencana perbaikan.
- Retensi, masking, dan kontrol akses diterapkan.
- Backup sebelum cutover tersedia dan tervalidasi.

#### 17.4 Operasi

- Service desk siap.
- Jalur eskalasi dan kontak vendor tersedia.
- Hypercare memiliki jadwal dan petugas.
- Status page atau kanal komunikasi tersedia.
- Cutover checklist disetujui.
- Keputusan go/no-go memiliki peserta dan otoritas jelas.

### 18. Cutover Produksi

Urutan cutover:

1. Konfirmasi persetujuan go-live.
2. Aktifkan change freeze.
3. Verifikasi backup dan titik pemulihan.
4. Hentikan atau batasi perubahan pada sistem sumber sesuai kebutuhan.
5. Jalankan migrasi delta.
6. Rekonsiliasi data kritis.
7. Deploy release candidate.
8. Jalankan migrasi database yang kompatibel.
9. Verifikasi konfigurasi dan secret.
10. Jalankan smoke test teknis.
11. Jalankan smoke test bisnis dari PO sampai warehouse entry.
12. Aktifkan integrasi dan consumer secara bertahap.
13. Aktifkan fitur untuk kelompok pilot atau persentase pengguna.
14. Pantau error, latensi, queue, dan rekonsiliasi.
15. Putuskan lanjut, tahan, atau rollback.
16. Umumkan status layanan.
17. Tutup cutover setelah seluruh pemeriksaan lulus.

### 19. Pelatihan dan Adopsi

#### 19.1 Kelompok Pelatihan

- Pengguna operasional.
- Supervisor.
- Administrator aplikasi.
- Service desk.
- Tim integrasi dan operasi.
- Auditor dan compliance.

#### 19.2 Materi

- Proses end-to-end.
- Arti setiap status.
- Pembuatan dan pembaruan shipment.
- Pengelolaan dokumen.
- Proses kepabeanan.
- Penerimaan dan selisih barang.
- Penanganan exception.
- Dashboard dan laporan.
- Keamanan akun dan data.
- Jalur support.
- Prosedur saat integrasi gagal.

#### 19.3 Metode

- Train-the-trainer.
- Sesi praktik berbasis skenario.
- Panduan singkat per role.
- Video pendek untuk tugas umum.
- Simulasi di UAT.
- Knowledge base.
- Office hour selama pilot dan hypercare.

Keberhasilan pelatihan diukur melalui penyelesaian simulasi, bukan kehadiran saja.

### 20. Monitoring dan Observability

#### 20.1 Monitoring Teknis

Pantau:

- Availability.
- Error rate.
- Latensi API.
- Throughput.
- Koneksi database.
- Queue depth dan umur pesan.
- Retry dan dead-letter count.
- Job terjadwal.
- Storage dokumen.
- Kegagalan autentikasi.
- Penggunaan CPU, memori, dan disk.
- Status integrasi eksternal.
- Waktu replikasi dan backup.

#### 20.2 Monitoring Bisnis

Pantau:

- PO tanpa shipment.
- Shipment tanpa pembaruan status.
- ETA terlewat.
- Dokumen wajib belum lengkap.
- Customs hold melebihi target.
- Barang tiba tetapi belum diterima.
- Barang diterima tetapi belum masuk gudang.
- Selisih kuantitas atau berat.
- Event duplikat atau tidak berurutan.
- Persentase keberhasilan sinkronisasi.
- Lead time per tahap.
- Jumlah intervensi manual.

#### 20.3 Alert

Setiap alert memiliki:

- Ambang yang dapat ditindaklanjuti.
- Severity.
- Pemilik.
- Runbook.
- Kanal notifikasi.
- Jadwal eskalasi.
- Aturan deduplikasi.
- Target acknowledgment dan penyelesaian.

Alert tanpa tindakan jelas dihapus atau diperbaiki.

### 21. Hypercare dan Perbaikan

Hypercare berlangsung 2–4 minggu setelah go-live, menyesuaikan volume dan risiko.

Aktivitas:

- Monitoring lebih ketat.
- Daily operational review.
- Rekonsiliasi harian.
- Dukungan pengguna prioritas.
- Analisis defect dan pola penggunaan.
- Penyempurnaan SOP dan materi pelatihan.
- Perbaikan cepat untuk masalah berdampak tinggi.
- Penghapusan input ganda setelah stabil.
- Pengukuran KPI terhadap baseline.

Prioritas perbaikan:

1. Keamanan dan kehilangan data.
2. Gangguan alur bisnis kritis.
3. Akurasi status dan integrasi.
4. Kinerja.
5. Usability.
6. Fitur lanjutan.

### 22. Post-Implementation Review

Review dilakukan setelah masa hypercare.

Bahasan:

- Pencapaian KPI.
- Insiden dan akar masalah.
- Akurasi migrasi.
- Efektivitas integrasi.
- Kualitas pelatihan.
- Beban support.
- Performa dan kapasitas.
- Efektivitas rollback dan runbook.
- Technical debt yang terbukti berdampak.
- Fitur yang tidak digunakan.
- Rencana rilis berikutnya.

Keluaran:

- Laporan pencapaian.
- Daftar tindakan dengan pemilik dan tenggat.
- Backlog perbaikan terurut.
- Keputusan penghentian sistem lama.
- Pembaruan arsitektur, SOP, dan kontrol operasional.

### 23. Rencana Rilis Bertahap

| Rilis                  | Cakupan                                                     | Pengguna               | Gerbang                                        |
| ---------------------- | ----------------------------------------------------------- | ---------------------- | ---------------------------------------------- |
| R0 — Internal Alpha    | Alur inti dengan data sintetis                              | Tim produk, teknis, QA | Build stabil dan test inti lulus               |
| R1 — MVP/UAT           | PO, shipment, dokumen, customs, penerimaan, warehouse entry | Key user               | UAT dan keamanan lulus                         |
| R2 — Pilot             | Integrasi nyata dan shipment terbatas                       | Lokasi atau rute pilot | KPI pilot tercapai                             |
| R3 — Production Wave 1 | Pengguna dan volume terbatas                                | Unit prioritas         | Stabilitas dan rekonsiliasi tercapai           |
| R4 — Production Wave 2 | Perluasan gudang, rute, dan mitra                           | Pengguna lebih luas    | Support dan kapasitas siap                     |
| R5 — Full Rollout      | Seluruh cakupan yang disetujui                              | Semua pengguna target  | Operasi stabil dan sistem lama siap dihentikan |
| R6 — Optimization      | Analitik, otomasi, dan peningkatan UX                       | Seluruh pengguna       | Manfaat terukur dan data cukup                 |

### 24. Tata Kelola Keputusan Rilis

| Keputusan                       | Penanggung jawab                                  |
| ------------------------------- | ------------------------------------------------- |
| Prioritas ruang lingkup         | Product Owner                                     |
| Penerimaan proses bisnis        | Business Process Owner                            |
| Kesiapan teknis                 | Engineering Lead                                  |
| Kualitas dan hasil test         | QA Lead                                           |
| Kesiapan keamanan               | Security Owner                                    |
| Kesiapan data dan migrasi       | Data Owner                                        |
| Kesiapan operasi                | Operations Lead                                   |
| Keputusan go/no-go              | Sponsor bisnis bersama pemilik teknis dan operasi |
| Keputusan rollback saat insiden | Incident Commander                                |

Semua keputusan go-live, penundaan, pengecualian risiko, dan rollback dicatat beserta waktu, alasan, pemberi persetujuan, dan tindakan lanjutan.

## Risiko, Asumsi, dan Pertanyaan Terbuka

### Skala Penilaian

| Nilai  | Kemungkinan                            | Dampak                                                                                  |
| ------ | -------------------------------------- | --------------------------------------------------------------------------------------- |
| Rendah | Jarang terjadi; kontrol tersedia       | Gangguan kecil; tanpa dampak pada kepatuhan atau operasi utama                          |
| Sedang | Dapat terjadi selama operasi normal    | Penundaan proses, kerja manual, atau data perlu koreksi                                 |
| Tinggi | Sering terjadi atau sulit dikendalikan | Pengiriman terhenti, pelanggaran regulasi, kehilangan data, atau dampak finansial besar |

### Daftar Risiko

| ID   | Risiko                                                                                                               | Kemungkinan | Dampak | Mitigasi dan Kontrol                                                                                                                                                      | Indikator/Pemicu                                                                     | Rencana Kontingensi                                                                                                      | Pemilik                                      |
| ---- | -------------------------------------------------------------------------------------------------------------------- | ----------: | -----: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------- |
| R-01 | Data PO, invoice, packing list, HS code, jumlah, berat, atau nilai tidak lengkap dan tidak konsisten                 |      Tinggi | Tinggi | Validasi kolom wajib; referensi master data; pemeriksaan format dan rentang; rekonsiliasi antar dokumen; audit perubahan; antrean koreksi                                 | Persentase data gagal validasi meningkat; selisih antar dokumen; penolakan deklarasi | Tahan proses pada status pengecualian; minta koreksi sumber data; izinkan koreksi terotorisasi dengan jejak audit        | Product Owner; Kepala Operasi Ekspor-Impor   |
| R-02 | Duplikasi shipment, container, airway bill, bill of lading, atau nomor deklarasi                                     |      Sedang | Tinggi | Unique constraint pada pengenal utama sesuai lingkup; idempotency key untuk integrasi; deteksi kemiripan; proses merge terkontrol                                         | Dua record memakai referensi sama; event carrier berulang                            | Karantina record duplikat; pilih record kanonis; gabungkan histori tanpa menghapus audit trail                           | Data Owner; Engineering Lead                 |
| R-03 | HS code, negara asal, Incoterms, kurs, atau klasifikasi barang salah                                                 |      Sedang | Tinggi | Master data terversi; persetujuan petugas berwenang; validasi terhadap jenis barang dan negara; masa berlaku referensi                                                    | Koreksi berulang; perbedaan perhitungan bea; temuan audit                            | Hentikan pengajuan; lakukan klasifikasi ulang; simpan alasan dan bukti keputusan                                         | Compliance Lead                              |
| R-04 | API carrier, freight forwarder, pelabuhan, maskapai, atau agen tidak stabil atau berubah                             |      Tinggi | Tinggi | Adapter per penyedia; timeout; retry dengan backoff; circuit breaker; idempotensi; pemantauan SLA; contract test; versioning API                                          | Error rate atau latensi melewati ambang; perubahan schema; autentikasi gagal         | Gunakan impor file atau input manual; tampilkan waktu pembaruan terakhir; eskalasi ke penyedia                           | Integration Lead                             |
| R-05 | Carrier tidak menyediakan detail atau frekuensi status yang dibutuhkan                                               |      Tinggi | Sedang | Definisikan status minimum; petakan status eksternal ke status internal; dukung pembaruan manual dengan bukti; nilai cakupan sebelum onboarding                           | Status berhenti lama; banyak status `unknown`; perbedaan dengan portal carrier       | Hubungi forwarder; gunakan sumber alternatif; tandai status sebagai belum terverifikasi                                  | Logistics Lead                               |
| R-06 | Pembaruan status terlambat, tidak berurutan, atau datang setelah status final                                        |      Tinggi | Tinggi | Simpan waktu kejadian dan waktu penerimaan; pemrosesan idempoten; aturan urutan status; rekonsiliasi berkala; SLA freshness; alert status basi                            | Selisih waktu melewati SLA; status mundur; shipment tanpa event baru                 | Rekonsiliasi dari sumber utama; koreksi status dengan audit trail; beri label data terlambat                             | Operations Lead; SRE Lead                    |
| R-07 | Perubahan regulasi kepabeanan, larangan barang, persyaratan dokumen, tarif, atau format deklarasi                    |      Sedang | Tinggi | Aturan terversi berdasarkan yurisdiksi dan tanggal berlaku; pemantauan regulasi; review legal; konfigurasi tanpa perubahan kode jika layak; regression test               | Pemberitahuan regulator; penolakan deklarasi; tarif berbeda                          | Aktifkan aturan baru; hentikan transaksi terdampak; proses manual terkontrol sampai sistem diperbarui                    | Compliance Lead; Legal                       |
| R-08 | Ketergantungan pada sistem kepabeanan, ERP, WMS, bank, penyedia kurs, tanda tangan digital, atau penyimpanan dokumen |      Tinggi | Tinggi | Inventaris dependensi; SLA dan jalur eskalasi; health check; buffer antrean; retry aman; ekspor data; prosedur degradasi layanan                                          | Downtime; antrean menumpuk; SLA dilanggar                                            | Operasi manual terbatas; sinkronisasi ulang setelah pulih; prioritaskan transaksi mendekati tenggat                      | Enterprise Architecture Lead                 |
| R-09 | Dokumen perdagangan bocor, diubah, dihapus, atau diakses pihak tidak berwenang                                       |      Sedang | Tinggi | RBAC dengan least privilege; MFA untuk peran sensitif; enkripsi saat transit dan tersimpan; malware scan; checksum; versi dokumen; audit log immutable; kebijakan retensi | Unduhan massal; login anomali; checksum berubah; akses lintas perusahaan             | Cabut sesi dan kredensial; isolasi dokumen; aktifkan prosedur respons insiden; lakukan notifikasi sesuai kewajiban hukum | Security Lead; Data Protection Officer       |
| R-10 | Dokumen kedaluwarsa atau versi lama dipakai untuk deklarasi                                                          |      Sedang | Tinggi | Status dokumen; tanggal berlaku; relasi dokumen ke shipment; hanya versi disetujui dapat diajukan; peringatan kedaluwarsa                                                 | Dokumen diganti setelah persetujuan; deklarasi merujuk versi lama                    | Batalkan pengajuan jika mungkin; ajukan koreksi; simpan hubungan antara versi lama dan baru                              | Document Control Owner                       |
| R-11 | Pengguna membagikan akun atau hak akses tidak dicabut setelah perubahan peran                                        |      Sedang | Tinggi | SSO; MFA; provisioning berbasis grup; review akses berkala; otomatisasi joiner-mover-leaver; larangan akun bersama                                                        | Login bersamaan dari lokasi berbeda; akun tidak aktif tetap memiliki akses           | Nonaktifkan akun; paksa reset kredensial; review aktivitas dan dampak                                                    | IT Identity Owner                            |
| R-12 | Adopsi pengguna rendah karena alur lebih lambat daripada spreadsheet, email, atau portal lama                        |      Tinggi | Tinggi | Libatkan pengguna operasional; minimalkan input ulang; integrasi sumber data; bulk upload tervalidasi; pelatihan berbasis peran; dukungan masa transisi                   | Aktivitas sistem rendah; banyak proses dilakukan di luar sistem; data terlambat      | Tunjuk champion per unit; sederhanakan alur; wajibkan sistem sebagai sumber status resmi setelah kesiapan tercapai       | Product Owner; Change Management Lead        |
| R-13 | Pengguna memasukkan status manual tanpa bukti atau dengan waktu kejadian salah                                       |      Sedang | Sedang | Wajibkan sumber, waktu kejadian, dan alasan; lampiran untuk status kritis; persetujuan berjenjang; audit trail                                                            | Banyak koreksi manual; status manual bertentangan dengan integrasi                   | Tandai belum terverifikasi; minta validasi supervisor; koreksi tanpa menghapus histori                                   | Operations Manager                           |
| R-14 | Pemetaan status berbeda antar carrier menghasilkan status internal salah                                             |      Tinggi | Sedang | Kamus status per carrier; aturan pemetaan terversi; sampel uji nyata; status fallback `Tidak Diketahui`; review berkala                                                   | Lonjakan status fallback; urutan status tidak logis                                  | Nonaktifkan pemetaan bermasalah; tampilkan status mentah; perbaiki dan proses ulang event                                | Integration Lead; Product Owner              |
| R-15 | Gangguan jaringan atau perangkat di gudang menghambat penerimaan dan put-away                                        |      Sedang | Tinggi | Desain responsif; input minimal; dukungan pemindaian barcode; antrean lokal hanya jika kebutuhan terbukti; pemantauan konektivitas                                        | Scan gagal; penerimaan tertunda; input ganda                                         | Gunakan formulir penerimaan terkontrol; input ulang dengan idempotency key setelah koneksi pulih                         | Warehouse Manager; IT Operations             |
| R-16 | Barang fisik tidak cocok dengan PO, packing list, atau dokumen kepabeanan                                            |      Sedang | Tinggi | Scan item/container; toleransi terdefinisi; pencatatan selisih; foto dan bukti; approval untuk overage, shortage, atau damage                                             | Selisih jumlah, berat, nomor seri, atau kondisi                                      | Karantina barang; buat kasus pengecualian; koordinasi dengan pemasok, carrier, dan kepabeanan                            | Warehouse Manager; Procurement Lead          |
| R-17 | Perhitungan lead time, demurrage, detention, atau SLA salah karena zona waktu dan kalender kerja                     |      Sedang | Tinggi | Simpan timestamp UTC; tampilkan zona lokal; kalender hari libur per lokasi; definisi titik awal dan akhir terdokumentasi                                                  | Perbedaan tagihan; tenggat terlewat; durasi negatif                                  | Hitung ulang dengan aturan yang benar; tandai metrik terdampak; koreksi laporan                                          | Product Owner; Finance Lead                  |
| R-18 | Volume event, dokumen, atau pengguna melampaui kapasitas                                                             |      Sedang | Tinggi | Uji beban berdasarkan proyeksi; indeks DB; pagination; pemrosesan asinkron; batas ukuran file; kebijakan arsip; capacity alert                                            | Antrean tumbuh; latensi naik; DB atau storage mendekati batas                        | Tambah kapasitas; batasi proses nonkritis; prioritaskan event operasional                                                | Engineering Lead; SRE Lead                   |
| R-19 | Audit trail tidak lengkap atau dapat diubah                                                                          |      Rendah | Tinggi | Catat aktor, waktu, nilai lama dan baru, sumber, alasan, serta correlation ID; akses tulis terbatas; retensi sesuai regulasi; verifikasi integritas                       | Perubahan tanpa aktor; gap histori; log hilang                                       | Bekukan transaksi terkait; pulihkan dari backup; lakukan investigasi dan rekonstruksi                                    | Security Lead; Internal Audit                |
| R-20 | Backup tidak dapat dipulihkan atau pemulihan melebihi RTO/RPO                                                        |      Rendah | Tinggi | Backup otomatis terenkripsi; uji restore berkala; salinan terpisah; runbook; target RTO/RPO disetujui                                                                     | Uji restore gagal; backup terlambat; checksum tidak cocok                            | Aktifkan disaster recovery; hentikan perubahan berisiko; rekonsiliasi transaksi setelah pemulihan                        | SRE Lead                                     |
| R-21 | Data lintas perusahaan, negara, atau entitas hukum tercampur                                                         |      Rendah | Tinggi | Tenant isolation; filter otorisasi di server; pengujian akses negatif; klasifikasi data; pembatasan ekspor                                                                | Pengguna melihat shipment entitas lain; hasil pencarian lintas tenant                | Cabut akses; isolasi tenant; lakukan respons insiden dan analisis dampak                                                 | Security Lead; Engineering Lead              |
| R-22 | Retensi atau penghapusan data melanggar kewajiban hukum dan kebutuhan audit                                          |      Sedang | Tinggi | Jadwal retensi per jenis dokumen dan yurisdiksi; legal hold; penghapusan terverifikasi; persetujuan Legal                                                                 | Data melewati masa retensi; permintaan penghapusan berkonflik dengan audit           | Terapkan legal hold; tunda penghapusan; dokumentasikan dasar hukum                                                       | Legal; Data Protection Officer               |
| R-23 | Notifikasi gagal, berlebihan, atau dikirim ke penerima salah                                                         |      Sedang | Sedang | Preferensi pengguna; deduplikasi; retry; dead-letter queue; masking data sensitif; daftar penerima berbasis peran                                                         | Bounce rate tinggi; notifikasi ganda; alert tidak ditindaklanjuti                    | Gunakan dashboard operasional; koreksi penerima; kirim ulang notifikasi kritis                                           | Product Owner; SRE Lead                      |
| R-24 | Ketergantungan vendor menghambat migrasi atau penghentian layanan                                                    |      Sedang | Sedang | Kepemilikan data jelas; format ekspor terbuka; dokumentasi API; klausul exit; backup di bawah kendali organisasi                                                          | Harga atau syarat berubah; kualitas layanan turun; ekspor tidak lengkap              | Ekspor data dan dokumen; aktifkan penyedia alternatif; jalankan migrasi bertahap                                         | Vendor Manager; Enterprise Architecture Lead |

### Risiko Keamanan Dokumen: Kontrol Minimum

Kontrol berikut wajib sebelum produksi:

1. Terapkan autentikasi terpusat dan MFA untuk administrator, approver, serta pengguna dengan akses dokumen sensitif.
2. Terapkan RBAC berdasarkan perusahaan, unit, lokasi, dan fungsi kerja. Otorisasi wajib diperiksa pada server untuk setiap objek.
3. Enkripsi koneksi memakai TLS. Enkripsi dokumen, backup, dan kredensial saat tersimpan.
4. Larang URL dokumen publik permanen. Gunakan URL bertanda tangan dengan masa berlaku singkat.
5. Pindai malware sebelum dokumen dapat diunduh pengguna lain atau diteruskan ke integrasi.
6. Simpan checksum, versi, pengunggah, waktu unggah, klasifikasi, dan relasi dokumen.
7. Catat tampilan, unduhan, perubahan metadata, penggantian versi, ekspor, dan penghapusan.
8. Masking data sensitif pada log, notifikasi, dan lingkungan nonproduksi.
9. Terapkan retensi, legal hold, dan penghapusan sesuai yurisdiksi.
10. Uji akses lintas tenant, privilege escalation, kebocoran melalui URL, dan ekspor massal sebelum rilis.

### Asumsi

| ID   | Asumsi                                                                                                       | Dasar/Konsekuensi                                                                      | Pemilik Validasi             | Batas Waktu Validasi             |
| ---- | ------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------- | ---------------------------- | -------------------------------- |
| A-01 | Setiap PO memiliki ID unik dari ERP atau sistem procurement                                                  | ID menjadi kunci referensi utama; perubahan ID setelah shipment dibuat tidak diizinkan | Procurement Lead             | Sebelum desain integrasi final   |
| A-02 | Satu PO dapat memiliki banyak shipment, dan satu shipment dapat mencakup banyak PO                           | Model data memerlukan relasi banyak-ke-banyak antara PO dan shipment                   | Product Owner                | Sebelum finalisasi model domain  |
| A-03 | Container, bill of lading, airway bill, dan deklarasi kepabeanan tidak selalu tersedia untuk semua moda      | Field bersifat kondisional berdasarkan moda dan negara                                 | Logistics Lead               | Sebelum desain formulir          |
| A-04 | ERP menjadi sumber utama PO, pemasok, item, nilai, mata uang, dan cost center                                | Perubahan data komersial dilakukan di ERP lalu disinkronkan                            | Enterprise Architecture Lead | Sebelum pembangunan konektor ERP |
| A-05 | WMS menjadi sumber utama penerimaan, lokasi penyimpanan, dan put-away                                        | Sistem tracking menerima hasil WMS, bukan menggantikan fungsi inti WMS                 | Warehouse Manager            | Sebelum pembangunan konektor WMS |
| A-06 | Sistem tracking menjadi sumber status lintas proses dan histori event                                        | Dashboard dan laporan operasional membaca status kanonis dari sistem ini               | Product Owner                | Sebelum UAT                      |
| A-07 | Carrier dan forwarder menyediakan kombinasi API, webhook, EDI, email, atau file                              | Tidak semua integrasi real-time; SLA berbeda per penyedia                              | Integration Lead             | Saat asesmen setiap penyedia     |
| A-08 | Status eksternal dapat dipetakan ke taksonomi status internal                                                | Status mentah tetap disimpan untuk audit dan pemrosesan ulang                          | Product Owner                | Sebelum contract test            |
| A-09 | Pembaruan manual tetap dibutuhkan untuk penyedia tanpa integrasi                                             | Input manual wajib memiliki sumber, waktu kejadian, dan aktor                          | Operations Lead              | Sebelum UAT                      |
| A-10 | Pengguna memiliki identitas perusahaan dan dapat memakai SSO                                                 | Akun lokal hanya untuk akun teknis atau kondisi yang disetujui Security                | IT Identity Owner            | Sebelum pilot                    |
| A-11 | Dokumen asli tetap dapat disimpan sesuai aturan lokasi data dan lisensi vendor                               | Jika tidak, sistem hanya menyimpan metadata dan tautan ke repositori resmi             | Legal; Security Lead         | Sebelum pemilihan storage        |
| A-12 | Semua timestamp sumber dapat dikonversi ke UTC atau memiliki zona waktu yang diketahui                       | Timestamp tanpa zona ditandai ambigu dan memerlukan aturan sumber                      | Integration Lead             | Sebelum implementasi event model |
| A-13 | Organisasi menetapkan SLA pembaruan status per tahap dan sumber                                              | Alert status basi memerlukan ambang yang disetujui                                     | Operations Lead              | Sebelum konfigurasi monitoring   |
| A-14 | Tim Compliance menyediakan aturan, tanggal berlaku, dan persetujuan perubahan regulasi                       | Engineering tidak menentukan interpretasi regulasi                                     | Compliance Lead              | Sebelum rilis per yurisdiksi     |
| A-15 | Data historis tidak seluruhnya bersih atau lengkap                                                           | Migrasi memakai validasi, rekonsiliasi, dan penandaan kualitas data                    | Data Migration Lead          | Sebelum dry run migrasi          |
| A-16 | Operasi manual terkontrol dapat dipakai saat integrasi eksternal gagal                                       | Runbook, batas kewenangan, dan rekonsiliasi wajib tersedia                             | Operations Lead              | Sebelum go-live                  |
| A-17 | Volume awal dan pertumbuhan dapat diperkirakan dari data 12–24 bulan                                         | Estimasi dipakai untuk uji beban, kapasitas DB, antrean, dan storage                   | SRE Lead                     | Sebelum performance test         |
| A-18 | Bahasa utama antarmuka adalah Bahasa Indonesia; istilah perdagangan internasional tetap memakai istilah baku | Lokalisasi tambahan ditunda sampai kebutuhan negara lain disetujui                     | Product Owner                | Sebelum desain UI final          |
| A-19 | Data pribadi dalam dokumen dibatasi pada kebutuhan perdagangan dan kepatuhan                                 | Data tidak relevan harus dimasking atau tidak dikumpulkan                              | Data Protection Officer      | Sebelum DPIA atau review privasi |
| A-20 | Pengguna gudang memiliki perangkat dengan kamera atau pemindai barcode yang didukung                         | Proses penerimaan bergantung pada kemampuan scan yang tervalidasi                      | Warehouse Manager            | Sebelum pilot gudang             |

### Keputusan yang Masih Dibutuhkan

| ID   | Keputusan                                                      | Opsi Utama                                                                   | Kriteria Keputusan                                             | Pemilik Keputusan                           | Dibutuhkan Sebelum       |
| ---- | -------------------------------------------------------------- | ---------------------------------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------- | ------------------------ |
| D-01 | Sumber status kanonis untuk setiap tahap                       | ERP; sistem tracking; WMS; carrier; sistem kepabeanan                        | Otoritas data, ketepatan waktu, auditabilitas                  | Steering Committee                          | Finalisasi arsitektur    |
| D-02 | Taksonomi status internal dan aturan transisi                  | Status global tunggal; status per moda; status per negara                    | Kemudahan operasi, konsistensi laporan, variasi proses         | Product Owner; Operations Lead              | Implementasi workflow    |
| D-03 | SLA pembaruan status                                           | Per tahap; per penyedia; per tingkat prioritas                               | Kebutuhan operasi, kemampuan sumber, biaya                     | Operations Lead                             | Konfigurasi alert        |
| D-04 | Strategi integrasi tiap mitra                                  | API/webhook; EDI; file; email; input manual                                  | Cakupan, SLA, keamanan, biaya, stabilitas                      | Integration Lead                            | Onboarding mitra         |
| D-05 | Sistem penyimpanan dokumen resmi                               | Object storage sistem; document management system; penyimpanan vendor        | Retensi, keamanan, pencarian, residensi data, biaya            | Enterprise Architecture Lead; Security Lead | Desain dokumen           |
| D-06 | Masa retensi per jenis data dan dokumen                        | Berdasarkan regulasi negara dan kebijakan perusahaan                         | Kepatuhan, audit, biaya storage, legal hold                    | Legal; Compliance Lead                      | Go-live                  |
| D-07 | Batas ukuran, format, dan jumlah file                          | PDF dan format gambar; dokumen office terbatas; arsip dilarang atau dibatasi | Keamanan, kebutuhan bisnis, kemampuan preview                  | Security Lead; Product Owner                | Implementasi unggah      |
| D-08 | Model tenant dan pemisahan entitas                             | Tenant per perusahaan; per grup; per negara                                  | Isolasi data, administrasi, pelaporan konsolidasi              | Security Lead; Enterprise Architecture Lead | Desain otorisasi         |
| D-09 | Peran dan matriks persetujuan                                  | Berbasis fungsi; nilai; negara; jenis barang                                 | Segregation of duties, kecepatan proses, audit                 | Compliance Lead; Operations Lead            | Implementasi RBAC        |
| D-10 | Toleransi selisih penerimaan                                   | Nol; persentase; aturan per kategori barang                                  | Risiko finansial, karakteristik barang, kontrak pemasok        | Warehouse Manager; Finance Lead             | Implementasi receiving   |
| D-11 | Kebijakan perubahan status final                               | Tidak dapat diubah; dapat dikoreksi melalui reversal; persetujuan khusus     | Auditabilitas, kebutuhan koreksi, dampak laporan               | Product Owner; Internal Audit               | UAT                      |
| D-12 | Cakupan migrasi historis                                       | Shipment aktif; 12 bulan; seluruh data tersedia                              | Kebutuhan laporan, kualitas data, biaya migrasi                | Steering Committee                          | Rencana migrasi          |
| D-13 | Target RTO dan RPO                                             | Berdasarkan kritikalitas proses dan jam operasi                              | Dampak downtime, biaya infrastruktur, kewajiban bisnis         | Business Owner; SRE Lead                    | Desain disaster recovery |
| D-14 | Kanal notifikasi                                               | Dalam aplikasi; email; SMS; platform pesan perusahaan                        | Urgensi, keamanan, biaya, kebiasaan pengguna                   | Product Owner                               | Implementasi notifikasi  |
| D-15 | Mekanisme identifikasi barang                                  | Barcode internal; GS1; QR code; nomor seri; input manual                     | Standar pemasok, perangkat gudang, granularitas tracking       | Warehouse Manager                           | Pilot gudang             |
| D-16 | Kebutuhan operasi offline                                      | Tidak ada; formulir manual; antrean perangkat terbatas                       | Kualitas jaringan, risiko duplikasi, kompleksitas sinkronisasi | Warehouse Manager; Engineering Lead         | Desain receiving         |
| D-17 | Penyedia kurs dan aturan pembulatan                            | ERP; bank sentral; penyedia komersial                                        | Kebutuhan akuntansi, tanggal kurs, auditabilitas               | Finance Lead                                | Implementasi perhitungan |
| D-18 | Yurisdiksi rilis pertama                                       | Negara dan pelabuhan prioritas                                               | Volume, kesiapan regulasi, integrasi, kapasitas dukungan       | Steering Committee                          | Perencanaan rilis        |
| D-19 | Pemilik operasional data master                                | Procurement; Compliance; Logistics; tim data terpusat                        | Keahlian domain, SLA koreksi, segregation of duties            | Business Owner                              | Go-live                  |
| D-20 | Batas data yang boleh dikirim ke penyedia AI/OCR, bila dipakai | Dilarang; data dimasking; penyedia privat yang disetujui                     | Kerahasiaan, residensi data, kontrak, akurasi                  | Security Lead; Legal                        | Evaluasi OCR             |

### Pertanyaan Terbuka

#### Proses Bisnis

1. Tahap mana yang wajib dipantau: PO, booking, pickup, departure, transshipment, arrival, customs clearance, delivery, receiving, atau put-away?
2. Apakah ekspor dan impor memakai workflow sama atau aturan terpisah?
3. Apakah shipment parsial, split shipment, consolidation, dan transshipment wajib didukung pada rilis pertama?
4. Siapa berwenang menahan, membatalkan, membuka kembali, atau mengoreksi shipment?
5. Status mana yang memerlukan persetujuan atau bukti dokumen?
6. Bagaimana penanganan barang rusak, kurang, lebih, ditolak, dikembalikan, atau disita?
7. Kapan shipment dianggap selesai: barang diterima, lolos inspeksi, atau selesai put-away?
8. Apakah biaya demurrage, detention, storage, duty, tax, dan freight masuk cakupan?

#### Data dan Integrasi

1. Sistem mana menjadi sumber utama untuk PO, item, pemasok, shipment, deklarasi, penerimaan, dan biaya?
2. Pengenal apa yang stabil untuk korelasi lintas sistem?
3. Carrier dan forwarder mana masuk rilis pertama?
4. Apakah penyedia mendukung webhook, polling API, EDI, SFTP, atau hanya portal?
5. Berapa batas rate API, masa retensi event, dan SLA tiap penyedia?
6. Bagaimana event tanpa referensi PO atau shipment diproses?
7. Apakah event mentah wajib disimpan? Berapa lama?
8. Apakah integrasi kepabeanan langsung diizinkan atau harus melalui broker?
9. Bagaimana rekonsiliasi setelah downtime atau kehilangan webhook?
10. Siapa menyetujui pemetaan status dan perubahan schema eksternal?

#### Kepatuhan dan Regulasi

1. Negara, zona perdagangan, dan jenis barang apa yang masuk cakupan?
2. Dokumen apa wajib per negara, moda, Incoterms, dan klasifikasi barang?
3. Berapa masa retensi minimum dan maksimum?
4. Apakah ada persyaratan residensi data atau larangan transfer lintas negara?
5. Apakah tanda tangan elektronik dan cap waktu dibutuhkan?
6. Apakah audit log harus memenuhi standar atau sertifikasi tertentu?
7. Siapa memberi interpretasi final saat regulasi ambigu?
8. Bagaimana aturan baru diuji dan diberlakukan tanpa mengubah transaksi historis?

#### Keamanan dan Privasi

1. Apakah pengguna eksternal seperti pemasok, broker, carrier, atau auditor mendapat akses langsung?
2. Apakah akses eksternal dibatasi per shipment, dokumen, perusahaan, dan periode?
3. Data apa diklasifikasikan rahasia, pribadi, atau terbatas?
4. Apakah unduhan, pencetakan, watermark, dan ekspor massal perlu dibatasi?
5. Apakah organisasi memiliki SIEM, DLP, key management, dan malware scanner standar?
6. Berapa lama audit akses dokumen harus disimpan?
7. Siapa menerima notifikasi insiden dan berwenang menonaktifkan akses?
8. Apakah lingkungan nonproduksi boleh memakai data produksi yang dimasking?

#### Operasi dan SLA

1. Berapa toleransi keterlambatan status untuk setiap tahap?
2. Jam operasi dan zona waktu mana berlaku untuk SLA?
3. Shipment mana dikategorikan kritis?
4. Siapa menerima alert status basi, integrasi gagal, atau dokumen kedaluwarsa?
5. Kapan kegagalan otomatis dialihkan ke proses manual?
6. Berapa target RTO, RPO, availability, dan waktu respons dukungan?
7. Bagaimana antrean pekerjaan diprioritaskan saat backlog?
8. Siapa bertanggung jawab melakukan rekonsiliasi harian?

#### Pengguna dan Adopsi

1. Berapa jumlah pengguna per peran, lokasi, dan jam sibuk?
2. Proses spreadsheet atau email mana harus dihentikan setelah go-live?
3. Apakah bulk upload diperlukan? Format apa yang masih dipakai?
4. Apakah antarmuka mobile atau perangkat rugged wajib?
5. Bahasa dan kebutuhan aksesibilitas apa yang harus didukung?
6. Siapa menjadi champion, trainer, dan pemilik SOP di setiap unit?
7. Metrik adopsi apa dipakai: pengguna aktif, kelengkapan data, ketepatan status, atau pengurangan pekerjaan manual?
8. Berapa lama masa parallel run sebelum sistem menjadi sumber resmi?

### Kriteria Penutupan Risiko dan Pertanyaan

Risiko dapat ditutup bila kontrol diterapkan, diuji, memiliki bukti, dan risiko residual diterima pemilik terkait. Asumsi dianggap valid setelah pemilik memberi konfirmasi terdokumentasi. Pertanyaan terbuka dianggap selesai setelah keputusan mencantumkan pemilik, tanggal berlaku, alasan, dampak, dan kebutuhan perubahan sistem.

Review daftar dilakukan:

- Mingguan selama discovery, pembangunan, migrasi, dan pilot.
- Sebelum setiap keputusan go/no-go.
- Setelah insiden besar, perubahan regulasi, atau perubahan kontrak pihak ketiga.
- Bulanan setelah produksi stabil.
- Segera saat risiko berdampak tinggi berubah kemungkinan, pemilik, atau mitigasinya.
