import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bada-sholat',
  templateUrl: './bada-sholat.page.html',
  styleUrls: ['./bada-sholat.page.scss'],
  standalone: false,
})
export class BadaSholatPage implements OnInit {

  constructor(
    private router: Router,
  ) { }

  ngOnInit() {
  }

  goToBadaSholat() {
    this.router.navigate(['/home']);
  }

}
