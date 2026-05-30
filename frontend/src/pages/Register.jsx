import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", {
        username,
        email,
        password,
      });

      alert("Registered successfully");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Register error");
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
    ">
      <div
        className="
        text-black
                bg-slate-300
                p-10
                rounded-2xl
                w-[400px]
                shadow-xl
            ">
        <h2
          className="
        text-black
                bg-slate-300
                p-2
                rounded-2xl
            ">
          Регистрация
        </h2>

        <input
          className="
        w-full
        p-3
        rounded-lg
         bg-slate-400
        border
        border-slate-600
        mb-4
    "
          placeholder="имя пользователя"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="
         w-full
         p-3
         rounded-lg
          bg-slate-400
         border
         border-slate-600
         mb-4
     "
          placeholder="почта"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="
        w-full
        p-3
        rounded-lg
         bg-slate-400
        border
        border-slate-600
        mb-4
    "
          placeholder="Пароль"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="
                        w-full
                        bg-cyan-500
                        py-3
                        rounded-lg
                        font-bold
                        hover:bg-cyan-600
                    "
         onClick={handleRegister}>Регистрация</button>
      </div>
    </div>
  );
}
