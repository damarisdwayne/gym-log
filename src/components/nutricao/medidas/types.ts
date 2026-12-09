export type CampoMedicao =
  | 'peso'
  | 'gordura'
  | 'pescoco'
  | 'cintura'
  | 'quadril'
  | 'abdomen'
  | 'abdomenInferior'
  | 'coxa'
  | 'braco'
  | 'bracoEsquerdo'
  | 'bracoDireito'
  | 'bracoEsquerdoContraido'
  | 'ombro'
  | 'torax'
  | 'coxaProximal'
  | 'panturrilha'
  | 'antebraco'
  | 'punho'

export type Medicao = {
  data: string
  valores: Partial<Record<CampoMedicao, number>>
}
