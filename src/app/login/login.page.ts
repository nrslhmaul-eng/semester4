import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage {
  isLoggedIn: boolean = false;

  constructor(private router: Router, private toastController: ToastController, private alertController: AlertController) 
  {}

    ionViewWillEnter() {
      const status = localStorage.getItem('isLoggedIn');
      this.isLoggedIn = status === 'true';
    }

  email = '';
  password = '';

  login() {
    if (!this.email || !this.password) {
      alert("Masukkan email dan password!");
      return;
    }

    // 1. Ambil semua data user dari LocalStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // 2. Cari user yang email DAN passwordnya cocok
    const userValid = users.find((u: any) => u.email === this.email && u.password === this.password);

    if (userValid) {
      // Simpan status login
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('currentUser', JSON.stringify(userValid)); // Simpan data user yang login

      alert("Login Berhasil!");
      this.router.navigate(['/home']);
    } else {
      alert("Email atau Password salah!");
    }
  }

  goToRegister() {
    this.router.navigate(['/registrasi']);
  }
  
  async lupaPassword() {
    const alert = await this.alertController.create({
      header: 'Lupa Password',
      inputs: [
        { name: 'email', type: 'email', placeholder: 'Masukkan Email Anda' },
        { name: 'jawaban', type: 'text', placeholder: 'Jawaban Keamanan Anda' }
      ],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Cek Password',
          handler: (data) => {
            this.prosesCekPassword(data.email, data.jawaban);
          }
        }
      ]
    });
    await alert.present();
  }

  prosesCekPassword(email: string, jawaban: string) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === email && u.jawaban === jawaban.toLowerCase());

    if (user) {
      this.tampilkanPassword(user.password);
    } else {
      alert("Email atau Jawaban Keamanan salah!");
    }
  }

  async tampilkanPassword(pass: string) {
    const alert = await this.alertController.create({
      header: 'Password Ditemukan',
      message: `Password Anda adalah: <strong>${pass}</strong>`,
      buttons: ['Sip, Paham!']
    });
    await alert.present();
  }
}
