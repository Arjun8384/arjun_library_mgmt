import apiClient from "../../api/apiClient";

const IssueBookPage = () => {
  const issueBook = async () => {
    await apiClient.post("/transactions/issue", {
      bookId: "",
      memberId: "",
      dueDate: ""
    });
  };

  return <button onClick={issueBook}>Issue Book</button>;
};

export default IssueBookPage;
