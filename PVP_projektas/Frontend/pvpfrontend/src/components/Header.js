import { Link, useLocation } from "react-router-dom";
import "./Header.css";
import Logo from "../pictures/Logo.png";
import userProfile from "../pictures/userProfile.png";

const Header = (props) => {
  const location = useLocation();
  const hideHeaderOnRoutes = [
    "/prisijungimas",
    "/registracija",
    "/personalizavimas/sritis",
    "/personalizavimas/daznis",
  ];

  const shouldHideHeader = hideHeaderOnRoutes.includes(location.pathname);

  if (shouldHideHeader) {
    return null;
  }

  return (
    <div className={"header"}>
      <div className={"content"}>
        <Link to={"/"} className={"logoLink"}>
          <img src={Logo} alt="Logo" className={"logo"} />
        </Link>
        <div className={"navItems"}>
          <div className={"navItem"}>
            <Link
              to={"/"}
              className={`navButton ${
                location.pathname === "/" ? "active" : ""
              }`}
            >
              Pagrindinis puslapis
            </Link>
          </div>
          <div className={"navItem"}>
            <Link
              to={"/about"}
              className={`navButton ${
                location.pathname === "/about" ? "active" : ""
              }`}
            >
              Apie mus
            </Link>
          </div>
          <p className="separator">|</p>

          {props.name !== "" ? (
            <>
              <div className={"navItem"}>
                <Link
                  to={"/profilis"}
                  className={`navButton ${
                    location.pathname === "/profilis" ? "active" : ""
                  }`}
                >
                  <img
                    src={userProfile}
                    alt="User profile"
                    className="userIcon"
                  ></img>
                  Profilis
                </Link>
              </div>
              <div className={"navItem"}>
                <Link
                  to={"/prisijungimas"}
                  onClick={props.logout}
                  className={"navButton secondaryNavButton"}
                >
                  Atsijungti
                </Link>
              </div>
            </>
          ) : (
            <>
              <div className={"navItem"}>
                <Link to={"/prisijungimas"} className={"navButton"}>
                Prisijungti
                </Link>
              </div>
              <div className={"navItem"}>
                <Link
                  to={"/registracija"}
                  className={"navButton secondaryNavButton"}
                >
                  Registruotis
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
