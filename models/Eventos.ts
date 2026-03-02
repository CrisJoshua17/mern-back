import mongoose from "mongoose";

const EventoSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    start: {
        type: String,
        required: true,
    },
    end: {
        type: String,
        required: true
    },
    notes: {
        type: String,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Usuario",
        required: true
    }
});

EventoSchema.method("toJSON", function () {
    const { __v, _id, ...object } = this.toObject();
    return {
        ...object,
        id: _id
    };
});

export default mongoose.model("Evento", EventoSchema);

