import { Request } from "express";

// Definimos una interfaz que extiende de Request para incluir nuestras propiedades personalizadas
export interface AuthRequest extends Request {
    uid?: string;
    name?: string;
}

export interface EventRequest extends Request {
    uid?: string;
   
}
export interface IPayload {
    uid: string;
    name: string;
}