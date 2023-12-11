export interface RequestByRolResponseModel {
  idRequest: string
  folio: number
  folioStr: string
  creationDate: string
  isComplete: boolean
  requestStatus: RequestStatus
  user: any
  direction: Direction
  obligatedSubject: ObligatedSubject
  nameRegulatoryProposal: string
  regulationMatter: string
  problem: string
  justificationProposal: string
  presentationDate: string
  publicInterfacePosting: boolean
}

export interface RequestStatus {
  id: string
  name: string
  description: string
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
