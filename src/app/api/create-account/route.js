import connectDatabase from "@/lib/db";
import User from "@/models/userModel";
import createToken from "@/utils/createToken";
import bcrypt from "bcryptjs";

import { NextResponse } from "next/server";

export async function POST(req) {
    await connectDatabase();
    const { username, email, password, confirmPassword } = await req.json()

    if (!username || !email || !password || !confirmPassword)
        return NextResponse.json({
            message: "All fields are required.",
        }, { status: 400 });

    if (password !== confirmPassword)
        return NextResponse.json({
            message: "Password didn't match.",
        }, { status: 400 });

    const isUsernameExists = await User.findOne({ username });
    const isUserExists = await User.findOne({ email });

    if (isUserExists)
        return NextResponse.json({ message: "user already exists." }, { status: 400 });

    if (isUsernameExists)
        return NextResponse.json({
            message: "username already taken.",
        }, { status: 400 });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    let response = NextResponse.json({
        userId: newUser._id,
        email: newUser.email,
        username: newUser.username,
    }, { status: 201 });

    createToken(response, newUser._id);
    return response;
}
