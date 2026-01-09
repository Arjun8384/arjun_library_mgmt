import apiClient from "../../api/apiClient";

const ReturnBookPage = () => {
  const returnBook = async () => {
    await apiClient.post("/transactions/return/ISSUE_ID");
  };

  return <button onClick={returnBook}>Return Book</button>;
};

export default ReturnBookPage;
