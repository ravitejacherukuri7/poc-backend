import { Schema, model, Document } from 'mongoose';

export interface IVote extends Document {
review: Schema.Types.ObjectId;
user: Schema.Types.ObjectId;
vote: 1 | -1; 
createdAt: Date;
}

const voteSchema = new Schema<IVote>({
review: { type: Schema.Types.ObjectId, ref: 'Review', required: true, index: true },
user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
vote: { type: Number, enum: [1, -1], required: true },
}, { timestamps: { createdAt: true, updatedAt: false } });

voteSchema.index({ review: 1, user: 1 }, { unique: true });

export const Vote = model<IVote>('Vote', voteSchema);