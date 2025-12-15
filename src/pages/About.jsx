import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="page">
      <h1>About RouteX</h1>
<p>
  RouteX is a simple React application created to demonstrate page navigation
  using React Router.
</p>
<p>
  The app includes multiple pages such as Home, About, and Users, allowing
  users to move between pages without reloading the browser.
</p>


      <Link to="/" className="btn">Go Back Home</Link>
    </div>
  );
};

export default About;