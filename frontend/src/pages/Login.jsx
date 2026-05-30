import { useState } from "react";
import api from "../api/api";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", {
        username,
        email,
        password,
      });
      localStorage.setItem("userId", res.data.user.id);
      localStorage.setItem("username", res.data.user.username);
      localStorage.setItem("token", res.data.token);

      navigate("/feed");
    } catch (err) {
      console.error(err);
      alert("Неверные данные");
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
          placeholder="Логин"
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
          placeholder="Почта"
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

        <button
          className="
                        w-full
                        bg-cyan-500
                        py-3
                        rounded-lg
                        font-bold
                        hover:bg-cyan-600
                    "
          onClick={handleLogin}>
          Войти
        </button>
        <Link
          to="/register"
          className="block w-full text-center bg-cyan-500 py-2 rounded-lg font-bold hover:bg-cyan-600 mt-4 transition-colors"
        >
          Регистрация
        </Link>
       
      </div>
    </div>
  );
}
