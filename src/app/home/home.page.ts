import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  isLoggedIn: boolean = false;
  streakCount: number = 0;
  isActiveToday: boolean = false;
  targetJumlah: number = 10; 
  targetNama: string = '';

  constructor(
    private router: Router,
    private alertController: AlertController,
  ) {}

  ionViewWillEnter() {
    const status = localStorage.getItem('isLoggedIn');
    this.isLoggedIn = status === 'true';

    const savedNama = localStorage.getItem('target_nama');
    this.targetNama = savedNama ? savedNama : 'Subhanallah'; // Pastikan ada nilai default

    const savedJumlah = localStorage.getItem('target_jumlah');
    this.targetJumlah = savedJumlah ? parseInt(savedJumlah, 10) : 10; // Gunakan radix 10
    
    this.checkStreak(); 
  }

  // --- LOGIKA STREAK KELIPATAN 10 (ALA TIKTOK) ---
  updateStreak() {
    this.streakCount++;
    
    // Simpan data terbaru ke storage
    const today = new Date().toISOString();
    localStorage.setItem('last_streak_date', today);
    localStorage.setItem('streak_count', this.streakCount.toString());
    
    this.isActiveToday = true;

    // Cek apakah kelipatan 10? (10, 20, 30, dst)
    if (this.streakCount > 0 && this.streakCount % 10 === 0) {
      this.showStreakMilestone(this.streakCount);
    }
  }

  async showStreakMilestone(count: number) {
    const alert = await this.alertController.create({
      header: '🔥 STREAK BOOM!',
      subHeader: `Luar Biasa!`,
      message: `Kamu sudah istiqomah selama ${count} hari. Pertahankan terus ya!`,
      cssClass: 'streak-alert', 
      buttons: ['GAS TERUS!']
    });
    await alert.present();
  }
  // ----------------------------------------------

  checkStreak() {
    const today = new Date();
    today.setHours(0, 0, 0, 0); 

    const lastDateStr = localStorage.getItem('last_streak_date');
    const savedStreak = localStorage.getItem('streak_count') || '0';
    let currentStreak = parseInt(savedStreak);

    if (lastDateStr) {
      const lastDate = new Date(lastDateStr);
      lastDate.setHours(0, 0, 0, 0);

      const diffTime = today.getTime() - lastDate.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays > 1) {
        currentStreak = 0;
        localStorage.setItem('streak_count', '0');
      }

      this.isActiveToday = (diffDays === 0);
    } else {
      this.isActiveToday = false;
    }

    this.streakCount = currentStreak;
  }

  async logout() {
    const alert = await this.alertController.create({
      header: 'Konfirmasi Keluar',
      message: 'Apakah kamu yakin ingin logout?',
      buttons: [
        { text: 'Batal', role: 'cancel' }, 
        {
          text: 'Ya, Keluar',
          handler: () => {
            // 1. HANYA hapus status login dan user yang aktif
            localStorage.setItem('isLoggedIn', 'false');
            localStorage.removeItem('currentUser'); 
            
            // 2. JANGAN hapus 'users' (biar akun di register nggak hilang)
            // 3. JANGAN hapus 'streak_count' kalau mau streak-nya tetap ada pas login lagi

            // Reset variabel di layar agar kembali ke tampilan awal
            this.isLoggedIn = false;
            this.streakCount = 0;
            this.isActiveToday = false;
            this.targetNama = 'Subhanallah';
            this.targetJumlah = 10;

            this.router.navigate(['/login']);
          }
        }
      ]
    });
    await alert.present();
  }

  // --- FUNGSI NAVIGASI ---
  goToLogin() { this.router.navigate(['/login']); }
  goToBadaSholat() { this.router.navigate(['/bada-sholat']); }
  goToRotibulHadad() { this.router.navigate(['/rotibul-hadad']); }
  goToKalkulator() { this.router.navigate(['/haid']); }
  goToWirdulLathif() { this.router.navigate(['/wirdul-lathif']); }
  goToTasbihBiasa() { this.router.navigate(['/tasbih'], { queryParams: { mode: 'biasa' } }); }
  goToTasbihIstiqomah() { this.router.navigate(['/tasbih'], { queryParams: { mode: 'istiqomah' } }); }

  cekAksesIstiqomah() {
    if (!this.isLoggedIn) {
      this.setTarget(); 
    } else {
      this.goToTasbihIstiqomah();
    }
  }

  async setTarget() {
    if (!this.isLoggedIn) {
      const alertLogin = await this.alertController.create({
        header: 'Akses Dibatasi',
        message: 'Kamu harus login dulu untuk mengatur target istiqomah.',
        buttons: [
          { text: 'Nanti', role: 'cancel' },
          { text: 'Login Sekarang', handler: () => { this.router.navigate(['/login']); } }
        ]
      });
      await alertLogin.present();
      return; 
    }
    
    const alertPilihDzikir = await this.alertController.create({
      header: 'Pilih Jenis Dzikir',
      inputs: [
        { name: 'dzikir', type: 'radio', label: 'Subhanallah', value: 'Subhanallah', checked: true },
        { name: 'dzikir', type: 'radio', label: 'Alhamdulillah', value: 'Alhamdulillah' },
        { name: 'dzikir', type: 'radio', label: 'Allahu Akbar', value: 'Allahu Akbar' },
        { name: 'dzikir', type: 'radio', label: 'Ya Lathif', value: 'Ya Lathif' },
        { name: 'dzikir', type: 'radio', label: 'Sholawat', value: 'Allahumma Sholli Ala Muhammad' },
        { name: 'dzikir', type: 'radio', label: 'Istighfar', value: 'Astagfirullah Al-Adzim' },
      ],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        { text: 'Lanjut', handler: (dataDzikir) => { this.inputJumlahTarget(dataDzikir); } }
      ]
    });
    await alertPilihDzikir.present();
  }

  async inputJumlahTarget(namaDzikir: string) {
    const alertIsiAngka = await this.alertController.create({
      header: `Target ${namaDzikir}`,
      subHeader: 'Mau istiqomah berapa kali sehari?',
      inputs: [{ name: 'jumlah', type: 'number', placeholder: 'Contoh: 33', min: 1 }],
      buttons: [
        { text: 'Kembali', handler: () => { this.setTarget(); } },
        {
          text: 'Simpan',
          handler: (dataAngka) => {
            if (!dataAngka.jumlah || dataAngka.jumlah <= 0) return false;
            localStorage.setItem('target_nama', namaDzikir);
            localStorage.setItem('target_jumlah', dataAngka.jumlah.toString());
            this.targetNama = namaDzikir;
            this.targetJumlah = parseInt(dataAngka.jumlah);
            return true;
          }
        }
      ]
    });
    await alertIsiAngka.present();
  }
}