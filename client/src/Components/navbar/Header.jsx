import { Link } from "react-router-dom";
import "../styles/Header.css";

function Header() {
  return (
    <>
      <section class="navbar custom-navbar navbar-fixed-top" role="navigation">
        <div class="container">
          <div class="navbar-header">
            <button
              class="navbar-toggle"
              data-toggle="collapse"
              data-target=".navbar-collapse"
            >
            </button>
          </div>

          <div class="collapse navbar-collapse">
            <ul class="nav navbar-nav">
              <li>
                <a href="/#home">Home</a>
              </li>
              <li>
                <a href="/#feature">Features</a>
              </li>
              <li>
                <a href="/#about">About us</a>
              </li>
              <li>
                <a href="/#pricing">Pricing</a>
              </li>
              <li>
                <a href="/#contact">Contact</a>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

export default Header;
