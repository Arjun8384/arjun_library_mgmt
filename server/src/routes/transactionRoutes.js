import express from "express";
import {
  issueBook,
  returnBook,
  getAllTransactions,
  getTransactionsByMember
} from "../controllers/transactionController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post(
  "/issue",
  authMiddleware,
  roleMiddleware("ADMIN", "LIBRARIAN"),
  issueBook
);

router.post(
  "/return/:issueId",
  authMiddleware,
  roleMiddleware("ADMIN", "LIBRARIAN"),
  returnBook
);

router.get("/", authMiddleware, getAllTransactions);
router.get("/member/:memberId", authMiddleware, getTransactionsByMember);

export default router;
