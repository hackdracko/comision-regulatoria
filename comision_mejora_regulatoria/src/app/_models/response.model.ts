export interface ResponseModel<T> {
    success: boolean;
    message: string;
    code: string;
    data: T,
    totalElements?: number,
    totalPages?: number
}