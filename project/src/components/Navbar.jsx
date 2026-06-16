import React from "react";
import {Link} from "react-router-dom";
function Navbar(){
    return(
        <>
        <div className="nav">
            <div className="logo">
                <h3>VS tracker</h3>
            </div>
            <div className="menubar">
                <ul>
                <Link to="/"> <li>Home</li></Link>
                <Link to="/about">   <li>About</li></Link>
                 <Link to="/analysis">  <li>Analysis</li></Link>
                </ul>
            </div>

        </div>
        
        </>
    );
}


export default Navbar;