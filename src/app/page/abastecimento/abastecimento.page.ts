import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-abastecimento',
  templateUrl: './abastecimento.page.html',
  styleUrls: ['./abastecimento.page.scss'],
  standalone: false
})
export class AbastecimentoPage {
  constructor(public router: Router) {}

  goBack() {
    // Volta para a home com os 4 botões
    this.router.navigateByUrl('/tabs/new-home');
  }
}
