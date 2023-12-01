export interface CatalogsResponseModel extends CatalogsNameResponseModel {
}

export interface CatalogsNameResponseModel {
    catalogName: string
    elements: CatalogsElementsResponseModel[]
}

export interface CatalogsElementsResponseModel {
    id: string
    name: string
    description: string
}
