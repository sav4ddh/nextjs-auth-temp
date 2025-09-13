import connectDatabase from "@/lib/db";
import User from "@/models/userModel";
import jwt from 'jsonwebtoken'
import { cookies } from "next/headers";

export async function getUserFromRequest(req) {
    await connectDatabase()

    const cookieStore = await cookies()
    const token = cookieStore.get("netflix")?.value

    if (!token) throw new Error("No token found.");

    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(decoded.userId).select("-password")

    if (!user) throw new Error("No user found.");
    return user
}