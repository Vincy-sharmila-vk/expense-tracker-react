import Navbar from "./Navbar";
import { Link } from "react-router-dom";

function Home(){
    return(
        <>
        <Navbar></Navbar>
        <div className="about">
            <h1>Expense Tracker</h1>
      <p className="about-content ">
        Manage your daily expenses efficiently and stay in control of your finances.
      </p>

      <h2 className="about">Features</h2>
      <ul className="about-content ">
        <li>Add and manage expenses easily</li>
        <li>Track income and expenses separately</li>
        <li>View total balance instantly</li>
        <li>Categorize transactions</li>
        <li>Analyze spending patterns</li>
      </ul>

      <Link to="/analysis">
        <button>Get Started</button>
      </Link>
        </div>
        </>
    );
}

export default Home;