import express from 'express';
import { 
  getBooks, getBookById, createBook, updateBook, deleteBook 
} from '../controllers/bookController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getBooks)
  .post(authMiddleware, createBook);

router.route('/:id')
  .get(getBookById)
  .put(authMiddleware, updateBook)
  .delete(authMiddleware, deleteBook);

export default router;
