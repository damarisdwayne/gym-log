import type { Dieta, Opcao, Refeicao } from '../../types'
import {
  almoco,
  CAFE_COM_IOGURTE,
  cafeComBanana,
  cafeDaManha,
  frangoDesfiadoDoJantar,
  hamburguer,
  jantar,
  JEJUM,
  macros,
  RECHEIO_DO_JANTAR,
  WHEY_GROWTH,
} from '../refeicoes'
import { porcao, TROCAS_ARROZ_COM_MACARRAO, TROCAS_CASTANHA } from '../trocas'

const REFEICAO_DA_TARDE: Refeicao = {
  id: 'refeicao-da-tarde',
  nome: 'Refeição da tarde',
  atalho: 'Tarde',
  emoji: '🍇',
  opcoes: [
    {
      id: 'tarde-bisnaguinha',
      titulo: 'Opção 1',
      calorias: 349,
      macros: macros(10.2, 49.4, 12.9),
      alimentos: [
        {
          ...porcao('Bisnaguinha (Panco)', '2 unidades', '40 g'),
          substituicoes: [
            porcao('Pão francês', '1 unidade', '50 g'),
            porcao('Pão de forma integral', '2 fatias', '50 g'),
            porcao('Pão de forma', '2 fatias', '50 g'),
            porcao('Pão caseiro', '1 fatia', '50 g'),
            porcao('Goma de tapioca', '2,5 colheres de sopa', '50 g'),
            porcao('Pão francês integral', '1 unidade', '100 g'),
            porcao('Torrada integral', '4 unidades', '40 g'),
            porcao('Torrada tradicional', '4 unidades', '40 g'),
          ],
        },
        {
          ...porcao('Requeijão light (Tirolez)', '1 colher de sopa', '30 g'),
          substituicoes: [
            porcao('Queijo minas frescal', '1 fatia', '30 g'),
            porcao('Queijo muçarela', '1 fatia', '20 g'),
            porcao('Cream cheese light', '1 colher de sopa cheia', '30 g'),
            porcao('Creme de ricota', '1,5 colher de sopa', '30 g'),
          ],
        },
        {
          ...porcao('Castanha de caju', '5 unidades', '12,5 g'),
          substituicoes: TROCAS_CASTANHA,
        },
        porcao('Uva Itália', '1 cacho pequeno', '170 g'),
      ],
    },
  ],
}

const PAO_FRANCES_COM_FRANGO: Opcao = {
  id: 'jantar-pao-frances',
  titulo: 'Pão francês com frango',
  calorias: 388,
  macros: macros(46.1, 31.2, 9.2),
  alimentos: [
    {
      ...porcao('Pão francês', '1 unidade', '50 g'),
      substituicoes: [
        porcao('Rap 10 tradicional', '1 unidade', '40 g'),
        porcao('Goma de tapioca', '2 colheres de sopa', '40 g'),
      ],
    },
    frangoDesfiadoDoJantar([
      porcao('Sobrecoxa de frango cozida sem pele com molho de tomate', '100 g'),
      porcao('Coxa de frango sem pele cozida', '100 g'),
    ]),
    ...RECHEIO_DO_JANTAR,
  ],
}

export const DIETA_SEG_SEX: Dieta = {
  id: 'seg-sex',
  titulo: 'Seg–Sex',
  dias: [1, 2, 3, 4, 5],
  calorias: 1626,
  macros: macros(133, 178.5, 44.2),
  arquivo: '/fichas/nutricao/plano-alimentar-2026-12-seg-sex.pdf',
  tamanho: '60 KB',
  refeicoes: [
    JEJUM,
    cafeDaManha([cafeComBanana(WHEY_GROWTH, 395, macros(30.8, 54.4, 7.2)), CAFE_COM_IOGURTE]),
    almoco(TROCAS_ARROZ_COM_MACARRAO),
    REFEICAO_DA_TARDE,
    jantar([hamburguer(80, 365, macros(39.2, 23.2, 12.7)), PAO_FRANCES_COM_FRANGO]),
  ],
}
