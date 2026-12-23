import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { models } from "@/lib/models";
type Ctx = { params: Promise<{ resource: string; id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  const { resource, id } = await params;
  const M = models[resource];
  if (!M) return NextResponse.json({ error: "Unknown table" }, { status: 404 });
  try {
    await connectDB();
    const { _id, password, createdAt, updatedAt, __v, ...data } = await req.json();
    const doc = await M.findByIdAndUpdate(id, data, { new: true, runValidators: true }).select("-password");
    return doc ? NextResponse.json(doc) : NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Could not update the record.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: Ctx) {
  const { resource, id } = await params;
  const M = models[resource];
  if (!M) return NextResponse.json({ error: "Unknown table" }, { status: 404 });
  try {
    await connectDB();
    const doc = await M.findByIdAndDelete(id);
    return doc
      ? NextResponse.json({ deleted: true })
      : NextResponse.json({ error: "Not found" }, { status: 404 });
  } catch (e: unknown) {
    const message = e instanceof Error ? e.message : "Could not delete the record.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
