export interface AgendaPublicResponseModel {
    idRequest: string
    folio: any
    direction: Direction
    obligatedSubject: ObligatedSubject
    nameRegulatoryProposal: string
    regulationMatter: string
    problem: string
    justificationProposal: string
    presentationDate: string
    creationDate: string
    user: any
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