import { Router } from 'express';
import { auth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createReviewSchema, voteSchema } from '../schemas/review.schema';
import { createReview, voteReview } from '../controllers/reviews.controller';

const router = Router();

router.post('/', auth, validate(createReviewSchema), createReview);
router.patch('/:id/vote', auth, validate(voteSchema), voteReview);

export default router;