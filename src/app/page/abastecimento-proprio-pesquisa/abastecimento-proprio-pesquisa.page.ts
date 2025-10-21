import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

type ResultadoAbastecimento = {
  numeroRequisicao: number;
  status: 'Concluída' | 'Não concluída';
  empreendimento: string | number;
  equipamento: string;
  bombaBico: string;          // ex: "3 | Tanque Itaquá"
  destino: string;            // ex: "EQ | Equipamento"
  data: string;               // ISO string ou dd/MM/yyyy
  observacao?: string;
};

@Component({
  selector: 'app-abastecimento-proprio-pesquisa',
  templateUrl: './abastecimento-proprio-pesquisa.page.html',
  styleUrls: ['./abastecimento-proprio-pesquisa.page.scss'],
  standalone: false
})
export class AbastecimentoProprioPesquisaPage {
  // filtros recebidos
  filtros: any = {};
  // resultados (mock por enquanto)
  resultados: ResultadoAbastecimento[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.route.queryParams.subscribe(params => {
      this.filtros = params;
      this.buscar();
    });
  }

  private buscar() {
    // TODO: trocar por chamada ao serviço/endpoint com this.filtros
    // Mock para layout:
    this.resultados = [
      {
        numeroRequisicao: 13763,
        status: 'Não concluída',
        empreendimento: 900,
        equipamento: 'Caminhão Basculante CB-22',
        bombaBico: '3 | Tanque Itaquá',
        destino: 'EQ | Equipamento',
        data: '2025-10-09',
        observacao: 'CAM. BASCULANTE GBP-3859'
      },
      {
        numeroRequisicao: 13762,
        status: 'Não concluída',
        empreendimento: 900,
        equipamento: 'Retroescavadeira RE-07',
        bombaBico: '1 | Tanque Central',
        destino: 'EQ | Equipamento',
        data: '2025-10-08',
        observacao: 'Serviço noturno'
      }
    ];
  }

  formatDate(d: string) {
    // recebe ISO ou yyyy-MM-dd, retorna dd/MM/yyyy de forma simples
    try {
      const date = new Date(d);
      const dd = String(date.getDate()).padStart(2, '0');
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const yyyy = date.getFullYear();
      return `${dd}/${mm}/${yyyy}`;
    } catch {
      return d;
    }
  }

  verDetalhes(item: ResultadoAbastecimento) {
    // TODO: Direcionar para a página de detalhes (quando existir)
    // this.router.navigate(['/tabs/abastecimento-proprio-detalhe', item.numeroRequisicao]);
    console.log('Ver detalhes', item);
  }

  voltarFiltros() {
    this.router.navigateByUrl('/tabs/abastecimento-proprio');
  }
}
