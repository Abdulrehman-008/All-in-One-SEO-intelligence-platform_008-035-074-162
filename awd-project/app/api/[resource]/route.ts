import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { models } from "@/lib/models";
import { hash } from "@/lib/password";
type Ctx = { params: Promise<{ resource: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const M = models[(await params).resource];
  if (!M) return NextResponse.json({ error: "Unknown table" }, { status: 404 });
  try {
    await connectDB();
    return NextResponse.json(await M.find().select("-password").sort({ createdAt: -1 }).lean());
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Could not load records.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request, { params }: Ctx) {
  const resource = (await params).resource;
  const M = models[resource];
  if (!M) return NextResponse.json({ error: "Unknown table" }, { status: 404 });
  try {
    await connectDB();
    const body = await req.json();
    if (resource === "users" && body.password) body.password = hash(body.password);
    const doc = await M.create(body);
    if (resource === "users") doc.password = undefined;
    return NextResponse.json(doc, { status: 201 });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Could not create the record.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
