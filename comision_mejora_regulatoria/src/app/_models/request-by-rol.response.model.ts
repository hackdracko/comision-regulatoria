export interface RequestByRolResponseModel {
  idRequest: string
  folio: number
  folioStr: string
  creationDate: string
  isComplete: boolean
  requestStatus: RequestStatus
  user: User
  direction: Direction
  obligatedSubject: ObligatedSubject
  nameRegulatoryProposal: string
  regulationMatter: string
  problem: string
  justificationProposal: string
  presentationDate: string
  publicInterfacePosting: boolean
  opinions: number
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

export interface User {
  id: string
  name: string
  lastName: string
  secondLastName: string
}
