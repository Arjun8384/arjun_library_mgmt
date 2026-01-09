import Issue from "../models/Issue.js";
import Book from "../models/Book.js";
import Member from "../models/Member.js";
import Fine from "../models/Fine.js";

/**
 * ISSUE A BOOK
 * POST /api/transactions/issue
 */
export const issueBook = async (req, res, next) => {
  try {
    const { bookId, memberId, dueDate } = req.body;

    // Validate member
    const member = await Member.findOne({ membershipId: memberId });
    if (!member) {
      return res.status(404).json({ message: "Member not found" });
    }

    // Validate book
    const book = await Book.findOne({ serialNo: bookId });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (book.availableCopies < 1) {
      return res.status(400).json({ message: "Book not available" });
    }

    // Create issue record
    const issue = await Issue.create({
      book: serialNo,
      member: membershipId,
      issuedBy: req.user.id, // from auth middleware
      issueDate: new Date(),
      dueDate
    });

    // Update book availability
    book.availableCopies -= 1;
    await book.save();

    res.status(201).json({
      message: "Book issued successfully",
      issue
    });
  } catch (error) {
    next(error);
  }
};

/**
 * RETURN A BOOK
 * POST /api/transactions/return/:issueId
 */
export const returnBook = async (req, res, next) => {
  try {
    const { issueId } = req.params;

    const issue = await Issue.findById(issueId).populate("book member");
    if (!issue) {
      return res.status(404).json({ message: "Issue record not found" });
    }

    if (issue.returnDate) {
      return res.status(400).json({ message: "Book already returned" });
    }

    issue.returnDate = new Date();

    // Calculate fine (₹10/day late example)
    let fineAmount = 0;
    if (issue.returnDate > issue.dueDate) {
      const lateDays = Math.ceil(
        (issue.returnDate - issue.dueDate) / (1000 * 60 * 60 * 24)
      );
      fineAmount = lateDays * 10;

      await Fine.create({
        member: issue.member._id,
        issue: issue._id,
        amount: fineAmount,
        status: "UNPAID"
      });
    }

    await issue.save();

    // Restore book availability
    issue.book.availableCopies += 1;
    await issue.book.save();

    res.status(200).json({
      message: "Book returned successfully",
      fine: fineAmount
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET ALL TRANSACTIONS
 * GET /api/transactions
 */
export const getAllTransactions = async (req, res, next) => {
  try {
    const transactions = await Issue.find()
      .populate("book", "title isbn")
      .populate("member", "name email")
      .sort({ createdAt: -1 });

    res.status(200).json(transactions);
  } catch (error) {
    next(error);
  }
};

/**
 * GET TRANSACTIONS BY MEMBER
 * GET /api/transactions/member/:memberId
 */
export const getTransactionsByMember = async (req, res, next) => {
  try {
    const { memberId } = req.params;

    const transactions = await Issue.find({ member: memberId })
      .populate("book", "title isbn")
      .sort({ createdAt: -1 });

    res.status(200).json(transactions);
  } catch (error) {
    next(error);
  }
};
