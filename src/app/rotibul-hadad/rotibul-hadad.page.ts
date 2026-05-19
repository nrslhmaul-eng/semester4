import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rotibul-hadad',
  templateUrl: './rotibul-hadad.page.html',
  styleUrls: ['./rotibul-hadad.page.scss'],
  standalone:false,
})
export class RotibulHadadPage implements OnInit {

  constructor(
    private router: Router,
  ) { }

  ngOnInit() {
  }

  goToRotibulHadad() {
    this.router.navigate(['/home'])
  }

}
