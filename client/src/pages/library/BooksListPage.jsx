import { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import Table from "../../components/ui/Table";

const BooksListPage = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    apiClient.get("/books").then((res) => setBooks(res.data));
  }, []);

  return (
    <Table
      columns={["title", "author", "isbn", "availableCopies"]}
      data={books}
    />
  );
};

export default BooksListPage;
