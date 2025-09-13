import { NextResponse } from "next/server"

export async function POST() {
    let response = NextResponse.json({ message: 'Logout successfully.' }, { status: 200 })
    response.cookies.set('netflix', "", {
        httpOnly: true,
        expires: new Date(0)
    })

    return response
}