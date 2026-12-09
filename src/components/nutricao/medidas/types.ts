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
  | 'bracoDireitoContraido'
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
