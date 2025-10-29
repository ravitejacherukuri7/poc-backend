import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { Book } from '../models/Book';
import { Review } from '../models/Review';
import { Vote } from '../models/Vote';

export const createReview = async (req: Request, res: Response) => {
const { bookId, rating, comment } = req.body as { bookId: string; rating: number; comment?: string };


if (!mongoose.isValidObjectId(bookId)) return res.status(400).json({ message: 'Invalid bookId' });
const bookExists = await Book.exists({ _id: bookId });
if (!bookExists) return res.status(404).json({ message: 'Book not found' });

try {
const review = await Review.create({ book: bookId, user: req.user!.id, rating, comment });
return res.status(201).json(review);
} catch (e: any) {
if (e.code === 11000) return res.status(409).json({ message: 'User already reviewed this book' });
throw e;
}
};

export const voteReview = async (req: Request, res: Response) => {
const { id } = req.params;
const { vote } = req.body as { vote: 'up' | 'down' };


if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid review id' });
const review = await Review.findById(id);
if (!review) return res.status(404).json({ message: 'Review not found' });

const val = vote === 'up' ? 1 : -1;

const existing = await Vote.findOne({ review: id, user: req.user!.id });
if (!existing) {
await Vote.create({ review: id, user: req.user!.id, vote: val });
} else if (existing.vote === val) {
return res.status(409).json({ message: 'You already voted this way' });
} else {
existing.vote = val;
await existing.save();
}

const tally = await Vote.aggregate([
{ $match: { review: new mongoose.Types.ObjectId(id) } },
{
$group: {
_id: '$review',
upvotes: { $sum: { $cond: [{ $eq: ['$vote', 1] }, 1, 0] } },
downvotes: { $sum: { $cond: [{ $eq: ['$vote', -1] }, 1, 0] } },
},
},
]);

const upvotes = tally[0]?.upvotes || 0;
const downvotes = tally[0]?.downvotes || 0;
const score = upvotes - downvotes;

return res.json({ reviewId: id, upvotes, downvotes, score });
};