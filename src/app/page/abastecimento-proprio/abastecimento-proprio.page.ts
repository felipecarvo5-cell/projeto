import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-abastecimento-proprio',
  templateUrl: './abastecimento-proprio.page.html',
  styleUrls: ['./abastecimento-proprio.page.scss'],
  standalone: false
})
export class AbastecimentoProprioPage {
  form: FormGroup;

  showDtIni = false;
  showDtFim = false;

  origens = [
    { id: 1, descricao: 'Tanque Principal' },
    { id: 2, descricao: 'Tanque Secundário' },
  ];

  equipamentos = [
    { id: 101, descricao: 'Pá Carregadeira PC-01' },
    { id: 102, descricao: 'Caminhão Basculante CB-22' },
    { id: 103, descricao: 'Retroescavadeira RE-07' },
  ];

  constructor(
    public router: Router,
    private fb: FormBuilder,
  ) {
    this.form = this.fb.group({
      // filtros opcionais
      origemId: [null],
      equipamentoId: [null],
      // datas obrigatórias
      dataInicial: [null, Validators.required],
      dataFinal: [null, Validators.required],
    });
  }

  // >>> AJUSTADO: botão NOVO abre a tela de edição <<<
  onNew() {
    this.router.navigateByUrl('/tabs/abastecimento-proprio-edicao');
  }

  openDate(which: 'ini' | 'fim') {
    if (which === 'ini') this.showDtIni = true;
    if (which === 'fim') this.showDtFim = true;
  }

  closeDate() {
    this.showDtIni = false;
    this.showDtFim = false;
  }

  onDatePicked(ev: CustomEvent, which: 'ini' | 'fim') {
    const iso = (ev.detail as any).value; // string ISO do ion-datetime
    if (which === 'ini') {
      this.form.patchValue({ dataInicial: iso });
    } else {
      this.form.patchValue({ dataFinal: iso });
    }
  }

  onPesquisar() {
    // valida campos obrigatórios (datas)
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // valida intervalo: dataFinal >= dataInicial
    const { dataInicial, dataFinal } = this.form.value;
    const ini = new Date(dataInicial);
    const fim = new Date(dataFinal);
    if (ini > fim) {
      console.warn('Período inválido: Data Final menor que Data Inicial');
      return;
    }

    const qp = {
      origemId: this.form.value.origemId,
      equipamentoId: this.form.value.equipamentoId,
      dataInicial: this.form.value.dataInicial,
      dataFinal: this.form.value.dataFinal
    };

    this.router.navigate(['/tabs/abastecimento-proprio-pesquisa'], { queryParams: qp });
  }
}
