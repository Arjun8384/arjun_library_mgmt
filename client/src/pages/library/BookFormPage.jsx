import { useState } from "react";
import apiClient from "../../api/apiClient";

const BookFormPage = () => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    isbn: "",
    availableCopies: 1
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    await apiClient.post("/books", book);
  };

  return (
    <form onSubmit={submitHandler}>
      <input placeholder="Title" onChange={e => setBook({...book, title: e.target.value})} />
      <input placeholder="Author" onChange={e => setBook({...book, author: e.target.value})} />
      <input placeholder="ISBN" onChange={e => setBook({...book, isbn: e.target.value})} />
      <button type="submit">Save</button>
    </form>
  );
};

export default BookFormPage;
