import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-haid',
  templateUrl: './haid.page.html',
  styleUrls: ['./haid.page.scss'],
  standalone: false,
})
export class HaidPage {
  tglMulai: string = ''; // Tanggal pertama kali keluar darah
  tglKeluarLagi: string = ''; // Tanggal darah keluar lagi setelah sempat mampet
  tglSuci: string = ''; // Tanggal mulai masa suci (mampet)
  
  hasilHukum: string = '';
  penjelasan: string = '';
  isHitung: boolean = false;

  constructor(
    private router: Router,
    private alertController: AlertController,
  ) {}

  cekHukumDarah() {
    if (!this.tglMulai) {
      alert("Mohon isi tanggal mulai keluar darah!");
      return;
    }

    let mulai = new Date(this.tglMulai);
    let akhir = this.tglKeluarLagi ? new Date(this.tglKeluarLagi) : new Date();

    // 1. Hitung hari ke berapa darah tersebut keluar
    const diffTime = akhir.getTime() - mulai.getTime();
    const hariKe = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    if (hariKe <= 0) {
      alert("Tanggal tidak valid!");
      return;
    }

    // 2. LOGIKA SIKLUS BERULANG (Jika tidak ada masa suci/berhenti)
    if (!this.tglSuci) {
      // Kita gunakan hitungan blok 15 harian
      // hariKe 1-15 -> sisa 1 s/d 15
      // hariKe 16-30 -> sisa 16 s/d 0
      let posisiDalamSiklus = hariKe % 30;

      if (posisiDalamSiklus >= 1 && posisiDalamSiklus <= 15) {
        this.hasilHukum = 'HAID';
        this.penjelasan = `Darah keluar terus-menerus hingga hari ke-${hariKe}. Berdasarkan siklus 15 harian, hari ini masuk dalam blok masa Haid.`;
      } else {
        // Jika posisi 16 s/d 30 (atau 0)
        this.hasilHukum = 'ISTIHADLOH';
        this.penjelasan = `Darah keluar terus-menerus hingga hari ke-${hariKe}. Karena sudah melewati 15 hari masa haid namun belum melewati 15 hari masa suci (hari 16-30), maka hukumnya adalah Istihadloh.`;
      }
    } 
    
    // 3. LOGIKA JIKA ADA MASA BERHENTI (Gunakan logika yang sudah kita buat sebelumnya)
    else {
      let mampet = new Date(this.tglSuci);
      let keluarLagi = new Date(this.tglKeluarLagi);
      const hariSuci = Math.floor((keluarLagi.getTime() - mampet.getTime()) / (1000 * 60 * 60 * 24));

      if (hariKe <= 15) {
        this.hasilHukum = 'MASIH HAID';
        this.penjelasan = `Darah keluar lagi di hari ke-${hariKe}. Masih dalam batas maksimal haid 15 hari.`;
      } else if (hariSuci < 15) {
        this.hasilHukum = 'ISTIHADLOH';
        this.penjelasan = `Darah keluar di hari ke-${hariKe}, namun masa suci baru berjalan ${hariSuci} hari (kurang dari syarat minimal 15 hari).`;
      } else {
        this.hasilHukum = 'HAID BARU';
        this.penjelasan = `Masa suci sudah cukup ${hariSuci} hari. Ini adalah awal masa haid yang baru.`;
      }
    }

    this.isHitung = true;
  }

  goToKalkulator() {
    this.router.navigate(['/home']);
  } 
}