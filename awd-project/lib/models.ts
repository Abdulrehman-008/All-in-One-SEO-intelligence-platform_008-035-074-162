import mongoose, { Schema, Model } from "mongoose";
const make = (name: string, def: mongoose.SchemaDefinition) =>
  (mongoose.models[name] as Model<any>) ||
  mongoose.model(name, new Schema(def, { timestamps: true }));

export const models: Record<string, Model<any>> = {
  users: make("User", { name: { type: String, required: true }, email: { type: String, required: true, unique: true }, password: { type: String, required: true }, role: { type: String, default: "user" } }),
  categories: make("Category", { name: { type: String, required: true }, description: String }),
  articles: make("Article", { title: { type: String, required: true }, source: String, url: String, category: String }),
  comments: make("Comment", { author: { type: String, required: true }, text: { type: String, required: true }, article: String }),
};
