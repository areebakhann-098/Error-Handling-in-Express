import CustomError from "./customError.js";

export class BadRequestError extends CustomError{
    constructor(message){
    super(message, 400);
    }
}
export class NotFoundError extends CustomError{
    constructor(message){
        super(message, 404);
    }
}
export class UnauthorizedError extends CustomError{
    constructor(message){
        super(message, 403);

    }

}
export class UnauthenticatedError extends CustomError{
    constructor(message){
        super(message, 401);
    }
}