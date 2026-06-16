import Navbar from "./Navbar";

function About(){
    return(
        <>
        <Navbar></Navbar>
        <div className="about">
        <h1>About Expense Tracker</h1>

      <p className="about-content">
        Expense Tracker helps users manage their personal finances by
        recording income and expenses in an organized manner.
      </p>

      <h2 className="about">Our Mission</h2>
      <p className="about-content">
        To make personal finance management simple, accessible, and effective.
      </p>

      <h2 className="about">Benefits</h2>
      <ul className="about-content ">
        <li>Better budgeting</li>
        <li>Improved financial awareness</li>
        <li>Easy expense monitoring</li>
        <li>Organized transaction history</li>
      </ul>
</div>
</>
    );
}

export default About;