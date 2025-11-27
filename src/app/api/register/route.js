import { connectDB } from "../../../lib/mongodb";
import { NextResponse } from "next/server";
import bycrypt from 'bcryptjs'
import User from "../../../models/User";

export async function POST(req) {
    try {
        const { name, email, password } = await req.json();
        const hashPassword = await bycrypt.hash(password, 10);
        await connectDB();
        await User.create({ name, email, password: hashPassword });

        return NextResponse.json({
            message: "User registered Successfuly.",
            success: true,
        });
    } catch (err) {
        return NextResponse.json({ message: 'An error occurred while registering the user.' }, { status: 500 })
    }
}