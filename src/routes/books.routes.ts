import { Router } from 'express';
import { createBook, listBooks, getBook } from '../controllers/books.controller';
import { auth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { createBookSchema } from '../schemas/book.schema';

const router = Router();

router.post('/', auth, validate(createBookSchema), createBook);
router.get('/', listBooks);
router.get('/:id', getBook);

export default router;