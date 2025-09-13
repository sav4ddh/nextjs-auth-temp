import { getUserFromRequest } from "@/middlewares/authMiddleware";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const user = await getUserFromRequest(req);

        console.log(user);

        return NextResponse.json({ userId: user._id, email: user.email, username: user.username }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: error.message }, { status: 401 });
    }
}
