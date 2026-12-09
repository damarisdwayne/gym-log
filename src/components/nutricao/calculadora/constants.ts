import type { SegmentedOption } from '@/components/ui/segmented'
import type {
  Atividade,
  CampoNumerico,
  DadosCalculadora,
  Objetivo,
  Sexo,
} from './types'

export const STORAGE_KEY = 'gym-log:calculadora:v1'

export const GUIA_MEDIDAS = '/fichas/nutricao/guia-medidas.pdf'

export const DADOS_INICIAIS: DadosCalculadora = {
  sexo: 'feminino',
  objetivo: 'eliminar',
  atividade: 'moderado',
  idade: '',
  altura: '',
  peso: '',
  pescoco: '',
  cintura: '',
  quadril: '',
  abdomen: '',
  abdomenInferior: '',
  coxa: '',
  braco: '',
  bracoEsquerdo: '',
  bracoEsquerdoContraido: '',
  bracoDireito: '',
  bracoDireitoContraido: '',
  ombro: '',
  torax: '',
  coxaProximal: '',
  panturrilha: '',
  antebraco: '',
  punho: '',
  gordura: '',
}

export const SEXOS: SegmentedOption<Sexo>[] = [
  { value: 'feminino', label: 'Feminino' },
  { value: 'masculino', label: 'Masculino' },
]

export const OBJETIVOS: SegmentedOption<Objetivo>[] = [
  { value: 'eliminar', label: 'Eliminar gordura', description: '−20% kcal' },
  { value: 'manter', label: 'Manter peso', description: 'manutenção' },
  { value: 'ganhar', label: 'Ganhar músculo', description: '+10% kcal' },
]

export const ATIVIDADES: SegmentedOption<Atividade>[] = [
  { value: 'sedentario', label: 'Sedentário', description: 'pouco ou nenhum exercício' },
  { value: 'pouco', label: 'Pouco ativo', description: 'treino leve 1–3x/semana' },
  { value: 'moderado', label: 'Moderadamente ativo', description: 'treino 3–5x/semana' },
  { value: 'muito', label: 'Muito ativo', description: 'treino intenso 6–7x/semana' },
  { value: 'extremo', label: 'Extremamente ativo', description: 'treino 2x/dia ou trabalho físico' },
]

export const FATOR_ATIVIDADE: Record<Atividade, number> = {
  sedentario: 1.2,
  pouco: 1.375,
  moderado: 1.55,
  muito: 1.725,
  extremo: 1.9,
}

type RegraObjetivo = {
  ajuste: number
  proteinaPorKg: number
  gorduraPorKg: number
}

export const REGRA_OBJETIVO: Record<Objetivo, RegraObjetivo> = {
  eliminar: { ajuste: -0.2, proteinaPorKg: 2.2, gorduraPorKg: 0.8 },
  manter: { ajuste: 0, proteinaPorKg: 1.8, gorduraPorKg: 0.9 },
  ganhar: { ajuste: 0.1, proteinaPorKg: 2, gorduraPorKg: 1 },
}

type Medida = { campo: CampoNumerico; label: string; dica: string }

const PESCOCO: Medida = {
  campo: 'pescoco',
  label: 'Pescoço',
  dica: 'Logo abaixo do pomo de adão',
}

const ABDOMEN: Medida = {
  campo: 'abdomen',
  label: 'Abdômen',
  dica: 'Na linha do umbigo',
}

export const MEDIDAS: Record<Sexo, Medida[]> = {
  feminino: [
    PESCOCO,
    { campo: 'cintura', label: 'Cintura', dica: '2 cm acima do umbigo' },
    {
      campo: 'quadril',
      label: 'Quadril',
      dica: 'Na maior curvatura do bumbum',
    },
  ],
  masculino: [PESCOCO, ABDOMEN],
}

const MEDIDAS_PROTOCOLO: Medida[] = [
  {
    campo: 'abdomenInferior',
    label: 'Abdômen inferior',
    dica: 'Abaixo da linha do umbigo',
  },
  {
    campo: 'bracoEsquerdo',
    label: 'Braço esq. relaxado',
    dica: 'No ponto médio do braço',
  },
  {
    campo: 'bracoEsquerdoContraido',
    label: 'Braço esq. contraído',
    dica: 'No pico do bíceps contraído',
  },
  {
    campo: 'bracoDireito',
    label: 'Braço dir. relaxado',
    dica: 'No ponto médio do braço',
  },
  {
    campo: 'bracoDireitoContraido',
    label: 'Braço dir. contraído',
    dica: 'No pico do bíceps contraído',
  },
  {
    campo: 'ombro',
    label: 'Ombro',
    dica: 'Por cima dos ombros, logo acima das axilas',
  },
  { campo: 'torax', label: 'Tórax', dica: 'Na linha das axilas' },
  {
    campo: 'coxaProximal',
    label: 'Coxa proximal esq.',
    dica: 'Logo onde termina o glúteo, relaxada',
  },
  {
    campo: 'panturrilha',
    label: 'Panturrilha relaxada',
    dica: 'Na parte mais larga da perna',
  },
  {
    campo: 'antebraco',
    label: 'Antebraço',
    dica: 'Logo abaixo do cotovelo, lado não dominante. Pode contrair',
  },
  { campo: 'punho', label: 'Punho', dica: 'Lado não dominante' },
]

export const MEDIDAS_EXTRAS: Record<Sexo, Medida[]> = {
  feminino: [ABDOMEN, ...MEDIDAS_PROTOCOLO],
  masculino: MEDIDAS_PROTOCOLO,
}
