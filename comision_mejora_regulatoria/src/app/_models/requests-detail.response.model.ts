export interface RequestDetailResponseModel {
  idRequest: string
  direction: Direction
  obligatedSubject: ObligatedSubject
  nameRegulatoryProposal: string
  regulationMatter: string
  regulationCreationModification: boolean
  problem: string
  justificationProposal: string
  presentationDate: string
  isComplete: boolean
  hasRegulatoryProposalsPresent: boolean
  hasCosts: number
  dictum: string
  exemptionFormatData?: any
  exanteFormatData?: any
  regulatoryOpinionFormatData?: any
  requestStatus?: RequestStatus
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

export interface ExemptionFormatData {
  idRequest: any
  nameRegulatoryProposal: string
  nameObligatedSubject: string
  receptionDate: string
  shippingDate: string
  typeRegulation: any
  otherTypeRegulation: any
  hasHistory: any
  reductionPublicConsultation: any
  nameAntecedentRegulation: any
  justifyReductionRequest: any
  legalBasisAr: any
  linkAr: any
  phone: string
  cellphone: string
  email: string
  explainBrieflyAr: any
  justifyReasonsNoCosts: any
  createsNewObligations: any
  modifyCreateProcedures: any
  reducesRestrictsBenefits: any
  establishesModifiesMethodologies: any
  attachElectronicVersions: any
  idAuthor: any
  observations: any
}

export interface RequestStatus {
  id: string
  name: string
  description: string
}