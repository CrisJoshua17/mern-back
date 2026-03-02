import { Request, Response } from "express"; 
import Eventos from "../models/Eventos";
import { EventRequest } from "../interfaces/interfaces";


export const getEvents = async (req: Request, res: Response) => {
    const eventos = await Eventos.find()
    .populate("user", "name");
    res.json(
        { 
            ok: true,
            msg: "Obtener eventos",
            eventos 
        }
    );
};

export const createEvent = async (req: EventRequest, res: Response) => {
    const evento = new Eventos(req.body);
    
    try {
        evento.user = req.uid as any;
       const eventoGuardado = await evento.save();
        res.status(201).json(
            { 
                ok: true,
                msg: "Evento creado",
                evento: eventoGuardado 
            }
        );
    } catch (error) {
        console.log(error);
        res.status(500).json(
            { 
                ok: false,
                msg: "Error al crear evento" 
            }
        );
    }
};

export const updateEvent = async (req: EventRequest, res: Response) => {
    const id = req.params.id;
    try {
        const evento = await Eventos.findById(id);
        if(!evento){
            return res.status(404).json(
                { 
                    ok: false,
                    msg: "Evento no encontrado" 
                }
            );
        }
        if(evento.user.toString() !== req.uid){
            return res.status(401).json(
                { 
                    ok: false,
                    msg: "No tienes permiso para actualizar este evento" 
                }
            );
        }
        const nuevoEvento = {
            ...req.body,
            user: req.uid
        }
        const eventoActualizado = await Eventos.findByIdAndUpdate(id, nuevoEvento, { new: true });
        res.status(200).json(
            { 
                ok: true,
                msg: "Evento actualizado",
                evento: eventoActualizado 
            }
        );

    } catch (error) {
        console.log(error);
        res.status(500).json(
            { 
                ok: false,
                msg: "Error al actualizar evento" 
            }
        );
    }
    
   
   
};

export const deleteEvent = async(req: EventRequest, res: Response) => {
    const id = req.params.id;
    try {
        const evento = await Eventos.findById(id);
        if(!evento){
            return res.status(404).json(
                { 
                    ok: false,
                    msg: "Evento no encontrado" 
                }
            );
        }
        if(evento.user.toString() !== req.uid){
            return res.status(401).json(
                { 
                    ok: false,
                    msg: "No tienes permiso para eliminar este evento" 
                }
            );
        }
        await Eventos.findByIdAndDelete(id);
        res.status(200).json(
            { 
                ok: true,
                msg: "Evento eliminado" 
        }
    );
    } catch (error) {
        console.log(error);
        res.status(500).json(
            { 
                ok: false,
                msg: "Error al eliminar evento" 
            }
        );
    }
};