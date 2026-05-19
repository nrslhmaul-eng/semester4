import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registrasi',
  templateUrl: './registrasi.page.html',
  styleUrls: ['./registrasi.page.scss'],
  standalone: false,
})
export class RegistrasiPage implements OnInit {

  constructor(
    private router: Router,
  ) { }

  ngOnInit() {
  }

  goToRegister() {
    this.router.navigate(['/login']);
  }

  email = '';
  password = '';

    // Tambahkan variabel ini di dalam class
  pertanyaan: string = '';
  jawabanKeamanan: string = '';

  register() {
    // Validasi sederhana
    if (!this.email || !this.password || !this.jawabanKeamanan) {
      alert("Semua kolom termasuk jawaban keamanan wajib diisi!");
      return;
    }

    const newUser = {
      email: this.email,
      password: this.password,
      pertanyaan: this.pertanyaan,
      jawaban: this.jawabanKeamanan.toLowerCase() // Simpan huruf kecil agar ceknya mudah
    };

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Cek apakah email sudah terdaftar
    const exists = users.find((u: any) => u.email === this.email);
    if (exists) {
      alert("Email sudah terdaftar!");
      return;
    }

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    alert("Registrasi Berhasil!");
    this.router.navigate(['/login']);
  }
}
