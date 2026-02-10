import "./Navbar.css";
import nykaa from "../assets/nykaa.webp";
import icon from "../assets/icon.webp";

function Navbar() {
  return (
   <div className="navbar">
  <div className="nav-container">
    <div className="nav-left">
      <img
        src={nykaa}
        className="logo"
      />

      <ul className="menu">
        <li>Categories</li>
        <li>Brands</li>
        <li>Luxe</li>
        <li>Nykaa Fashion</li>
        <li>Beauty Advice</li>
      </ul>
    </div>

<div className="nav-right">
  <input className="search" placeholder="Search on Nykaa" />
  <button className="signin">Sign in</button>

  <img src={icon} alt="Cart" className="cart-icon" />
</div>

  </div>
</div>

  );
}

export default Navbar;
