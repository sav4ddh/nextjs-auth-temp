import mongoose from "mongoose";

let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };

export default async function connectDatabase() {
    if (cached.conn) return cached.conn;

    if (!cached.promise)
        cached.promise = mongoose
            .connect(process.env.MONGODB_URI)
            .then(() => console.log("mongodb connected!."));

    cached.conn = await cached.promise
    return cached.conn
}
