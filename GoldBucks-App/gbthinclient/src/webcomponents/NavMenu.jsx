import React, { useEffect } from "react";
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { URI_HOME, URI_LOGIN, URI_PB_DASHBOARD } from '@/appcomponents/components/api/URL';

const NavMenu = () => {

    const navigate = useNavigate();
    
	const gotoLink = async (link) => {

		setTimeout(() => {
			navigate(link);
		}, 100);

	}

  useEffect(() => {
    const initMobileNav = () => {
      const navMenu = document.getElementById("nav-menu-container");
      if (navMenu) {
        const mobileNav = navMenu.cloneNode(true);
        mobileNav.id = "mobile-nav";
        mobileNav.querySelector("ul").classList.remove("nav-menu");
        document.body.appendChild(mobileNav);

        // Add mobile navigation toggle button
        const toggleButton = document.createElement("button");
        toggleButton.type = "button";
        toggleButton.id = "mobile-nav-toggle";
        toggleButton.innerHTML = '<i class="fa fa-bars"></i>';
        document.body.prepend(toggleButton);

        // Add overlay
        const overlay = document.createElement("div");
        overlay.id = "mobile-body-overly";
        document.body.appendChild(overlay);

        // Event listeners for mobile navigation
        toggleButton.addEventListener("click", () => {
          document.body.classList.toggle("mobile-nav-active");
          toggleButton.querySelector("i").classList.toggle("fa-times");
          toggleButton.querySelector("i").classList.toggle("fa-bars");
          overlay.style.display = document.body.classList.contains("mobile-nav-active") ? "block" : "none";
        });

        overlay.addEventListener("click", () => {
          document.body.classList.remove("mobile-nav-active");
          toggleButton.querySelector("i").classList.add("fa-bars");
          toggleButton.querySelector("i").classList.remove("fa-times");
          overlay.style.display = "none";
        });
      }
    };

    initMobileNav();
  }, []); // Empty dependency array ensures this runs only once when the component mounts.

  return (
    <div>
      <div id="nav-menu-container">
                <ul className="nav-menu">
                  <li className="menu-active">
                    <a href="#" onClick={(e) => gotoLink(URI_HOME)}>Home</a>
                </li>
                  <li><a href="#about">About Us</a></li>
                  <li><a href="#services">Services</a></li>
                  <li><a href="#portfolio">Portfolio</a></li>
                  <li><a href="#team">Team</a></li>
                  <li><a onClick={(e) => gotoLink(URI_PB_DASHBOARD)}>Public Dashboard</a></li>
                  <li className="menu-has-children"><a href="">Drop Down</a>
                    <ul>
                      <li><a href="#">Drop Down 1</a></li>
                      <li><a href="#">Drop Down 3</a></li>
                      <li><a href="#">Drop Down 4</a></li>
                      <li><a href="#">Drop Down 5</a></li>
                    </ul>
                  </li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
      </div>
      {/* Your other components */}
    </div>
  );
};

export default NavMenu;
