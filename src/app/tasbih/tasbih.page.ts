import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-tasbih',
  templateUrl: './tasbih.page.html',
  styleUrls: ['./tasbih.page.scss'],
  standalone: false,
})
export class TasbihPage implements OnInit {
  count: number = 0;
  targetJumlah: number = 10;
  targetNama: string = 'Tasbih';
  mode: string = 'biasa';
  isMuted: boolean = false; // Status suara
  
  audio = new Audio('../../assets/sounds/click.wav');

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private toastController: ToastController,
  ) {}

  ngOnInit() {
    this.audio.load();
  }

  ionViewWillEnter() {
    this.route.queryParams.subscribe(params => {
      this.mode = params['mode'] || 'biasa';
    });

    if (this.mode === 'istiqomah') {
      this.targetNama = localStorage.getItem('target_nama') || 'Dzikir';
      this.targetJumlah = parseInt(localStorage.getItem('target_jumlah') || '10');
      
      const savedCount = localStorage.getItem('jumlah_tasbih_istiqomah');
      this.count = savedCount ? parseInt(savedCount) : 0;
    } else {
      this.targetNama = 'Tasbih Biasa';
      const savedCount = localStorage.getItem('jumlah_tasbih_biasa');
      this.count = savedCount ? parseInt(savedCount) : 0;
    }
  }

  // --- LOGIKA UTAMA ---
  tambahHitungan() {
    this.count++;
    
    // Jalankan fungsi suara (Pengecekan Mute ada di dalam fungsi ini)
    this.playClickSound();

    if (this.mode === 'istiqomah') {
      localStorage.setItem('jumlah_tasbih_istiqomah', this.count.toString());
      
      if (this.count === this.targetJumlah && localStorage.getItem('isLoggedIn') === 'true') {
        this.aktifkanStreakHarian();
      }
    } else {
      localStorage.setItem('jumlah_tasbih_biasa', this.count.toString());
    }
  }

  // --- FUNGSI SUARA (Sudah diperbaiki) ---
  playClickSound() {
    if (!this.isMuted) {
      this.audio.currentTime = 0;
      this.audio.play().catch(err => console.log("Audio play error:", err));
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
  }

  // --- LOGIKA STREAK & NOTIFIKASI ---
  aktifkanStreakHarian() {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem('last_streak_date');

    if (lastDate !== today) {
      localStorage.setItem('last_streak_date', today);
      
      let currentStreak = parseInt(localStorage.getItem('streak_count') || '0');
      currentStreak++;
      localStorage.setItem('streak_count', currentStreak.toString());
      
      this.showSuccessToast();
    }
  }

  async showSuccessToast() {
    const toast = await this.toastController.create({
      message: `Alhamdulillah! Target ${this.targetNama} tercapai.`,
      duration: 2500,
      color: 'success',
      position: 'bottom'
    });
    await toast.present();
  }

  // --- NAVIGASI & RESET ---
  resetHitungan() {
    this.count = 0;
    if (this.mode === 'istiqomah') {
      localStorage.setItem('jumlah_tasbih_istiqomah', '0');
    } else {
      localStorage.setItem('jumlah_tasbih_biasa', '0');
    }
  }

  goToHome() {
    this.router.navigate(['/home']);
  }
}