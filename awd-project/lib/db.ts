import mongoose from "mongoose";
const g = global as unknown as { _m?: { c: typeof mongoose | null; p: Promise<typeof mongoose> | null } };
const cache = (g._m ??= { c: null, p: null });
export async function connectDB() {
  if (cache.c) return cache.c;
  cache.p ??= mongoose.connect(process.env.MONGODB_URI as string);
  return (cache.c = await cache.p);
}
