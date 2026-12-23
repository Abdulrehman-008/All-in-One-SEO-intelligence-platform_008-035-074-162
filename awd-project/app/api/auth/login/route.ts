import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { models } from "@/lib/models";
import { verify } from "@/lib/password";

export async function POST(req: Request) {
  const { email, password } = await req.json();
  await connectDB();
  const u = await models.users.findOne({ email: String(email || "").toLowerCase() });
  if (!u || !verify(password || "", u.password))
    return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
  return NextResponse.json({ _id: u._id, name: u.name, email: u.email, role: u.role });
}
