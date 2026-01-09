import { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import Table from "../../components/ui/Table";

const MembersListPage = () => {
  const [members, setMembers] = useState([]);

  useEffect(() => {
    apiClient.get("/members").then((res) => setMembers(res.data));
  }, []);

  return (
    <Table
      columns={["name", "email", "role"]}
      data={members}
    />
  );
};

export default MembersListPage;
