import { useState } from "react";
import apiClient from "../../api/apiClient";

const MemberFormPage = () => {
  const [member, setMember] = useState({
    name: "",
    email: "",
    password: ""
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    await apiClient.post("/members", member);
  };

  return (
    <form onSubmit={submitHandler}>
      <input placeholder="Name" onChange={e => setMember({...member, name: e.target.value})} />
      <input placeholder="Email" onChange={e => setMember({...member, email: e.target.value})} />
      <input placeholder="Password" type="password" onChange={e => setMember({...member, password: e.target.value})} />
      <button type="submit">Add Member</button>
    </form>
  );
};

export default MemberFormPage;
