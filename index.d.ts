import * as express from "express";

declare global {
    namespace Express {
        interface Request {
            uid?: any;
            name?: any;
        }
    }
}