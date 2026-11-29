import { Request, Response, NextFunction } from "express";

const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    let statusCode = err.statusCode ?? 500;
    let message = err.message || "Internal server Error";
    let errDetails = err;

    if (err.code === "23505") {
        message: "Please change your ISBN Number"
    }

    res.status(statusCode).send({
        message,
        error: errDetails
    })
}


export default globalErrorHandler;