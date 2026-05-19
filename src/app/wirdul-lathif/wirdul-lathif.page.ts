import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wirdul-lathif',
  templateUrl: './wirdul-lathif.page.html',
  styleUrls: ['./wirdul-lathif.page.scss'],
  standalone: false,
})
export class WirdulLathifPage implements OnInit {

  constructor(
    private router: Router,
  ) { }

  ngOnInit() {
  }

  goToWirdulLathif() {
    this.router.navigate(['/home']);
  }

}
