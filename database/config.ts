import mongoose from "mongoose";

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI!);
        console.log("DB connected");
    } catch (error) {
        console.log(error);
        throw new Error("Error al conectar a la base de datos");
    }
}


export default dbConnection;