import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import {FaSquareTwitter,FaSquareInstagram,FaYoutube,FaLinkedin} from "react-icons/fa6"

const Footer = () => {
  const { isAuthenticated } = useSelector((state) => state.user);
  return (<>
     <footer>
      <div>
        <img src="/logo.png" alt="logo" />
      </div>
      <div>
        <h4>Support</h4>
        <ul>
          <li>Noida Sector- 16</li>
          <li>jobportal@gmail.com</li>
          <li>+91 111 222 333</li>
        </ul>
      </div>
      <div>
        <h4>Quick Links</h4>
        <ul>
          <li>
            <Link to={"/"}>Home</Link>
          </li>
          <li>
            <Link to={"/jobs"}>Jobs</Link>
          </li>
          {isAuthenticated && (
            <li>
              <Link to={"/dashboard"}>Dashboard</Link>
            </li>
          )}
          <li></li>
        </ul>
      </div>
      <div>
        <h4>Follow Us</h4>
        <ul>
          <li>
            <Link to={"/"}>
              <span><FaSquareTwitter/></span>
              <span>Twitter (X)</span>
            </Link>
          </li>
          <li>
            <Link to={"/"}>
              <span><FaSquareInstagram/></span>
              <span>Instagram</span>
            </Link>
          </li>
          <li>
            <Link to={"/"}>
              <span><FaYoutube/></span>
              <span>YouTube</span>
            </Link>
          </li>
          <li>
            <Link to={"/"}>
              <span><FaLinkedin/></span>
              <span>LinkedIn</span>
            </Link>
          </li>
        </ul>
      </div>
    </footer>
    <div className="copyright">
      &copy; CopyRight 2024. All Rights Reserved By Harsh Panwar
    </div>
  </>
 

  );
};

export default Footer;
