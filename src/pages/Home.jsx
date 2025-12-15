import { Link } from "react-router-dom";

const Home = () => {
  return (
    // <div className="page">
      <div className="welcome-box">
        <h1>Welcome to the RouteX App</h1>

        <p>
          We’re glad you’re here! This app helps you easily explore different pages
          and view user information in a smooth and simple way.
        </p>

        <div className="btn-group">
          <Link to="/about" className="btn">About</Link>
          <Link to="/users" className="btn">View Users</Link>
        </div>
      </div>
    // </div>
  );
};

export default Home;