export type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  totalCopies: number;
  available: number;
};

export type Loan = {
  id: string;
  bookId: string;
  bookTitle: string;
  borrower: string;
  loanDate: string;
  returnDate: string | null;
};
