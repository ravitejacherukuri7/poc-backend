import { Schema, model, Document } from 'mongoose';

export type Genre = 'Programming' | 'Fiction' | 'Science' | 'History';

export interface IBook extends Document {
title: string;
author: string;
genre: Genre;
year: number;
summary?: string;
createdBy: Schema.Types.ObjectId;
createdAt: Date;
}

const bookSchema = new Schema<IBook>({
title: { type: String, required: true, minlength: 3, index: true },
author: { type: String, required: true },
genre: { type: String, required: true, enum: ['Programming', 'Fiction', 'Science', 'History'] },
year: { type: Number, required: true, min: 1800, max: new Date().getFullYear() },
summary: { type: String, maxlength: 500 },
createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
}, { timestamps: { createdAt: true, updatedAt: false } });


export const Book = model<IBook>('Book', bookSchema);