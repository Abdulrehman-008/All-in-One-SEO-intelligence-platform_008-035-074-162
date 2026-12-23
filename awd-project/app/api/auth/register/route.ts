import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { models } from "@/lib/models";
import { hash } from "@/lib/password";

export async function POST(req: Request) {
  const { name, email, password } = await req.json();
  if (!name || !email || !password || password.length < 6)
    return NextResponse.json({ error: "Enter a name, an email and a password of at least 6 characters." }, { status: 400 });
  await connectDB();
  if (await models.users.findOne({ email: email.toLowerCase() }))
    return NextResponse.json({ error: "This email is already registered. Try logging in." }, { status: 409 });
  const u = await models.users.create({ name, email: email.toLowerCase(), password: hash(password) });
  return NextResponse.json({ _id: u._id, name: u.name, email: u.email, role: u.role }, { status: 201 });
}
