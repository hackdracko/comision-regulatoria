export interface UsersResponseModel {
    id: string
    name: string
    lastName: string
    secondLastName: string
    idObligatedSubject?: string
    idDirection?: string
    telephone: string
    cellphone: string
    email: string
    password: any
    role?: Role
    enabled: boolean
    idAuthor: any
}

export interface Role {
    id: string
    name: string
    description: string
  }