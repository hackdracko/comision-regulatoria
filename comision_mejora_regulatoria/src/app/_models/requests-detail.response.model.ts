export interface RequestDetailResponseModel {
  idRequest: string
  direction: Direction
  obligatedSubject: ObligatedSubject
  nameRegulatoryProposal: string
  regulationMatter: string
  problem: string
  justificationProposal: string
  presentationDate: string
  isComplete: boolean
  hasCosts: boolean
}

export interface Direction {
  id: string
  name: string
  description: string
}

export interface ObligatedSubject {
  id: string
  name: string
  description: string
}
