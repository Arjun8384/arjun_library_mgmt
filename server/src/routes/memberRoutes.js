import express from 'express';
import { getMembers, createMember, getMember, updateMember } from '../controllers/memberController.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getMembers)
  .post(authMiddleware, createMember);

router.route('/:id')
  .get(getMember)
  .put(authMiddleware, updateMember);
export default router;
