import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

const toogleMode = () => {
  return localStorage.getItem("darkMode") || "light";
};

function Navbar() {
  const [theme, setTheme] = useState(toogleMode());
  const { title } = useParams();

  const hendleChangeTheme = () => {
    const newTheme = theme == "dark-mode" ? "light" : "dark-mode";

    localStorage.setItem("darkMode", theme);
    setTheme(newTheme);
  };

  useEffect(() => {
    document.body.classList = "";
    document.body.classList.add(theme);
  }, [theme]);
  return (
    <header className="header">
      <div className="header-container container">
        <div>
          {title && (
            <Link className="header-logo" to="/">
              <figure>
                <img
                  src={`../assest/icon-${title.toLocaleLowerCase()}.svg`}
                  alt=""
                />
              </figure>
              <span>{title}</span>
            </Link>
          )}
        </div>
        <div>
          <div className="dark-btn" onClick={hendleChangeTheme}>
            <input type="checkbox" checked={theme == "dark-mode"} readOnly />
            <span>
              <span></span>
              <span></span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
