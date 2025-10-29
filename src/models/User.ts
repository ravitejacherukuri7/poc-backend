import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
username: string;
email: string;
passwordHash: string;
createdAt: Date;
}

const userSchema = new Schema<IUser>({
username: { type: String, required: true, unique: true, minlength: 3, match: /^[a-zA-Z0-9]+$/ },
email: { type: String, required: true, unique: true, lowercase: true, match: /\S+@\S+\.\S+/ },
passwordHash: { type: String, required: true },
}, { timestamps: { createdAt: true, updatedAt: false } });


export const User = model<IUser>('User', userSchema);