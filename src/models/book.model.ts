import { Schema, model } from "mongoose";

const bookSchema = new Schema(
    {
        title: { type: String, required: true },
        author: { type: String, required: true },
        year: { type: Number, required: true },
        isPublished: { type: Boolean, default: false },
    },
    { timestamps: true }
);

export const Book = model("Book", bookSchema);