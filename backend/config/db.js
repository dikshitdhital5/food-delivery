import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb://Dikshit:Dikshit_2065@cluster0.dkm9mra.mongodb.net/').then(()=>console.log("DB connected"));
};
