export type FieldError ={
    error: string;
    field: string;
}

export type BaseResponse<T={}> = {
    data: T
    resuntCode: number
    messages: string[]
    fieldErrors: FieldError[]
}