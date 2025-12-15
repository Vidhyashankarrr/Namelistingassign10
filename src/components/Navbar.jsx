import { NavLink } from "react-router-dom";


const Navbar = () => {
  return (
    <nav className="navbar">
      <h2 className="logo">RouteX</h2>
      <div className="links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/users">Users</NavLink>
      </div>
    </nav>
  );
};

export default Navbar;