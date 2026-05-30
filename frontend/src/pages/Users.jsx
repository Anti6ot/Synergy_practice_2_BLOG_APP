import { useEffect, useState } from "react";

import api from "../api/api";
import Navbar from "../components/Navbar";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await api.get("/users");

      setUsers(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const followUser = async (id) => {
    try {
      await api.post(`/subscriptions/follow/${id}`);

      alert("Subscribed");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Navbar />
      <div
        className="
        p-4
        mb-6
    ">
        <h1
          className="
            text-4xl
            font-bold
            m-4
                ">
          Пользователи
        </h1>

        {users.map((user) => (
          <div
            className="
          relative
            bg-slate-200
            rounded-2xl
            p-6
            shadow-lg
            border
            border-slate-700
            mb-6
        "
            key={user.id}>
            <h3
              className="
            text-2xl
            m-2
                ">
              {user.username}
            </h3>

            <button
              className="
             bg-slate-300
             hover:bg-cyan-500
             p-2
             rounded-lg
             transition
                     "
              onClick={() => followUser(user.id)}>
              Подписаться
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
