import express from "express";
import { validarJWT } from "../middlewares/validar-jwt";
import { getEvents, createEvent, updateEvent, deleteEvent } from "../controllers/crudController";
import { check } from "express-validator";
import { isDate } from "../helpers/isDate";
import validarCampos from "../middlewares/validar-campos";

// api/events

export const eventsRouter = express.Router();

// Todas las rutas requieren JWT
eventsRouter.use(validarJWT);

eventsRouter.get("/", getEvents);

eventsRouter.post("/",[check("title", "El titulo es obligatorio").not().isEmpty(),
    check("start", "La fecha de inicio es obligatoria").not().isEmpty(),
    check("end", "La fecha de fin es obligatoria").not().isEmpty(),
    check("start", "La fecha de inicio debe ser una fecha valida").custom(isDate),
    check("end", "La fecha de fin debe ser una fecha valida").custom(isDate),
    validarCampos] 
    , createEvent);

eventsRouter.put("/:id", updateEvent);

eventsRouter.delete("/:id", deleteEvent);

