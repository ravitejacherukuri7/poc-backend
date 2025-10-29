import { Schema, model, Document } from 'mongoose';

export interface IReview extends Document {
book: Schema.Types.ObjectId;
user: Schema.Types.ObjectId;
rating: number; 
comment?: string;
createdAt: Date;
}

const reviewSchema = new Schema<IReview>({
book: { type: Schema.Types.ObjectId, ref: 'Book', required: true, index: true },
user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
rating: { type: Number, required: true, min: 1, max: 5 },
comment: { type: String, maxlength: 500 },
}, { timestamps: { createdAt: true, updatedAt: false } });

reviewSchema.index({ book: 1, user: 1 }, { unique: true });

export const Review = model<IReview>('Review', reviewSchema);