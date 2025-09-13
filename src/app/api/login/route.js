import connectDatabase from "@/lib/db";
import User from "@/models/userModel";
import createToken from "@/utils/createToken";
import bcrypt from "bcryptjs";

import { NextResponse } from "next/server";

export async function POST(req) {
    await connectDatabase()
    const { email, password } = await req.json();

    if (!email || !password)
        return NextResponse.json({
            message: "All fields are required.",
        }, { status: 400 });

    const user = await User.findOne({ email });
    if (!user)
        return NextResponse.json({ message: "user does not exist." }, { status: 400 });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect)
        return NextResponse.json({
            message: "email or password is incorrect.",
        }, { status: 400 });

    const response = NextResponse.json({
        userId: user._id,
        email: user.email,
        username: user.username,
    }, { status: 200 });

    createToken(response, user._id);
    return response
}
