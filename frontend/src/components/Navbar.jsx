import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav
      className="
    flex
    items-center
    justify-between
    px-8
    py-4
    bg-slate-900
    border-b
    border-slate-700
">
      <div className="flex gap-6">
        <Link className="text-white hover:text-cyan-400" to="/">
          Посты
        </Link>
      </div>
      <Link className="text-white hover:text-cyan-400" to="/feed">
        Лента
      </Link>
      <Link className="text-white hover:text-cyan-400" to="/users">
        Пользователи
      </Link>
      <Link className="text-white hover:text-cyan-400" to="/create-post">
        Создание поста
      </Link>

      {token ? (
        <button
          className="
          text-white
        bg-red-500
        px-4
        py-2
        rounded-lg
        hover:bg-red-600
    "
          onClick={logout}>
          выйти
        </button>
      ) : (
        <>
          <div className="flex gap-4">
          <Link className="text-white hover:text-cyan-400" to="/login">
            войти
          </Link>
          <Link className="text-white hover:text-cyan-400" to="/register">
            зарегестрироватся
          </Link>
          </div>
        </>
      )}
    </nav>
  );
}
