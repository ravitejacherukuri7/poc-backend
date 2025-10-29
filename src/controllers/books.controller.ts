import { Request, Response } from 'express';

$lookup: {
from: 'reviews',
localField: '_id',
foreignField: 'book',
as: 'reviews',
},
},
{
$addFields: {
averageRating: {
$cond: [{ $gt: [{ $size: '$reviews' }, 0] }, { $avg: '$reviews.rating' }, null],
},
totalReviews: { $size: '$reviews' },
},
},
{ $project: { reviews: 0 } },
{ $sort: sortStage },
{ $skip: skip },
{ $limit: limit },
];

const [items, total] = await Promise.all([
Book.aggregate(pipeline),
Book.countDocuments(match),
]);

return res.json({ page, limit, total, items });
};

export const getBook = async (req: Request, res: Response) => {
const { id } = req.params;
const book = await Book.findById(id).lean();
if (!book) return res.status(404).json({ message: 'Book not found' });

const reviews = await Review.aggregate([
{ $match: { book: book._id } },
{ $sort: { createdAt: -1 } },
{
$lookup: {
from: 'users',
localField: 'user',
foreignField: '_id',
as: 'user',
pipeline: [{ $project: { username: 1 } }],
},
},
{ $unwind: '$user' },
{
$lookup: {
from: 'votes',
localField: '_id',
foreignField: 'review',
as: 'votes',
},
},
{
$addFields: {
upvotes: { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.vote', 1] } } } },
downvotes: { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.vote', -1] } } } },
},
},
{ $addFields: { score: { $subtract: ['$upvotes', '$downvotes'] } } },
{ $project: { votes: 0 } },
]);

const averageRating = reviews.length ? reviews.reduce((s, r) => s + (r.rating || 0), 0) / reviews.length : null;
const totalReviews = reviews.length;
const totalVotes = reviews.reduce((s, r: any) => s + (r.score || 0), 0);

return res.json({
...book,
aggregate: { averageRating, totalReviews, totalVotes },
reviews,
});
};