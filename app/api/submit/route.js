import dbConnect from '../../../lib/dbConnect';
import Response from '../../../models/Response';
import { NextResponse } from 'next/server';

export async function POST(req) {
    try {
        await dbConnect();
        const data = await req.json();

        const response = await Response.create(data);

        return NextResponse.json({ success: true, data: response }, { status: 201 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
