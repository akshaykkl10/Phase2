import type { NextFunction, Request, Response } from "express";
import z, { ZodError } from "zod";

export function notFoundError(
    _request: Request,
    response: Response,
    _next: NextFunction
) {
    response.status(404).json({
        error: {
            code: "NOT_FOUND",
            message: "Route not found"
        }
    });
}

export function errorHandler(
    error: unknown,
    _request: Request,
    response: Response,
    next: NextFunction
) {
    if (error instanceof ZodError) {
        const flattened = z.flattenError(error);
       response.status(422).json({
            error: {
                code: "VALIDATION_ERROR",
                message: flattened.fieldErrors
            }
        }); 
        return;
    }
    if (error instanceof Error) {
        if(error.message == 'USER_EXISTS') {
            response.status(409).json({
                 error: {
                     code: "USER_EXISTS",
                     message: "The email is already registered."
                 }
            }); 
            next()
            return;
        }
        if(error.message == 'INVALID_USER') {
            response.status(409).json({
                 error: {
                     code: "INVALID_USER",
                     message: "The email is not registered."
                 }
            }); 
            next()
            return;
        }
        if(error.message == 'WRONG_PASSWORD') {
            response.status(409).json({
                 error: {
                     code: "WRONG_PASSWORD",
                     message: "The password is incorrect."
                 }
            }); 
            next()
            return;
        }
        if(error.message == 'TICKET_NOT_FOUND') {
            response.status(409).json({
                 error: {
                     code: "TICKET_NOT_FOUND",
                     message: "Ticket not found."
                 }
            }); 
            next()
            return;
        }
        if(error.message == 'TOKEN_EXPIRED') {
            response.status(401).json({
                 error: {
                     code: "TOKEN_EXPIRED",
                     message: "Your Session Expired. Please login again."
                 }
            }); 
            next()
            return;
        }
        if(error.message == 'TOKEN_INVALID') {
            response.status(401).json({
                 error: {
                     code: "TOKEN_INVALID",
                     message: "Your token is invalid."
                 }
            }); 
            next()
            return;
        }
        if(error.message == 'FORBIDDEN') {
            response.status(403).json({
                 error: {
                     code: "FORBIDDEN",
                     message: "You lack permissions for this action."
                 }
            }); 
            next()
            return;
        }
        response.status(500).json({
            error: {
                code: "UNKNOWN ERROR",
                message: error.message
            }
        }); 

    }
}