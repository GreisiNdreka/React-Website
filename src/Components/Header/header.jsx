import "./header.css";
import react from "../../assets/react.svg";

function Header() {
  return (
    <div className="header">
      <img
        className="logo"
        src="https://www.pngall.com/wp-content/uploads/15/React-Logo-PNG-HD-Image.png"
        alt=""
      />
      <nav className="menu">
        <a href="">About</a>
        <a href="">Pricing</a>
        <a href="">Contact</a>
        <a href="">Buy NFTS</a>
      </nav>
    </div>
  );
}

export default Header;
