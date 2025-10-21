import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-abastecimento-proprio-edicao',
  templateUrl: './abastecimento-proprio-edicao.page.html',
  styleUrls: ['./abastecimento-proprio-edicao.page.scss'],
  standalone: false
})
export class AbastecimentoProprioEdicaoPage {
  form: FormGroup;

  // controles de abertura dos modais de data/hora
  showData = false;
  showHora = false;

  // mocks de listas (substitua depois por chamadas de serviço)
  origens = [
    { id: 1, descricao: 'Tanque Principal' },
    { id: 2, descricao: 'Tanque Secundário' },
  ];
  equipamentos = [
    { id: 101, descricao: 'Pá Carregadeira PC-01' },
    { id: 102, descricao: 'Caminhão Basculante CB-22' },
    { id: 103, descricao: 'Retroescavadeira RE-07' },
  ];
  bombasBicos = [
    { id: '1', descricao: '1 | Tanque Central' },
    { id: '3', descricao: '3 | Tanque Itaquá' },
  ];
  destinos = [
    { id: 'EQ', descricao: 'EQ | Equipamento' },
    { id: 'OB', descricao: 'OB | Obra' },
  ];
  etapas = [
    { id: 'ETP1', descricao: 'Etapa 1' },
    { id: 'ETP2', descricao: 'Etapa 2' },
  ];
  insumos = [
    { id: 'DIE', descricao: 'Diesel S10' },
    { id: 'GAS', descricao: 'Gasolina' },
  ];
  blocos = [
    { id: 'A', descricao: 'Bloco A' },
    { id: 'B', descricao: 'Bloco B' },
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      requisicao: [null],                       // texto/numérico
      origemId: [null, Validators.required],    // select
      equipamentoId: [null, Validators.required],
      data: [null, Validators.required],        // ISO
      bombaBicoId: [null],
      destinoId: [null],
      empreendimento: [null],
      etapaId: [null],
      odometroAtual: [null],
      odometroAbastecimento: [null],
      horimetroAtual: [null],
      horimetro: [null],
      insumoId: [null, Validators.required],
      quantidade: [null, [Validators.required]], // número
      noBombaInicial: [null],
      noBombaFinal: [null],
      motoristaOperador: [null],
      colaboradorFrentista: [null],
      horaAbastecimento: [null],                // ISO (apenas hora)
      blocoId: [null],
      observacao: [null],
    });

    // Se vier um id pela rota (edição), você pode carregar os dados aqui
    // this.route.queryParams.subscribe(p => { ... });
  }

  abrirData() { this.showData = true; }
  abrirHora() { this.showHora = true; }
  fecharModal() { this.showData = false; this.showHora = false; }

  onDataPicked(ev: CustomEvent) {
    const iso = (ev.detail as any).value;
    this.form.patchValue({ data: iso });
  }
  onHoraPicked(ev: CustomEvent) {
    const iso = (ev.detail as any).value;
    this.form.patchValue({ horaAbastecimento: iso });
  }

  confirmar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload = this.form.value;
    console.log('Salvar/Confirmar:', payload);
    // TODO: chamar serviço para salvar; depois navegar/voltar
    this.router.navigateByUrl('/tabs/abastecimento-proprio-pesquisa');
  }
}
