import React from "react";
import { Link } from "react-router-dom";

import "./Nav.css";

const Nav = () => {
  return (
    <div className="nav">
      <div className="logo">
        <Link to="/">Unusual Designs</Link>
      </div>
      <div className="nav-items">
        <div className="nav-item">
          <Link to="/">• Inicio</Link>
        </div>
        <div className="nav-item">
          <Link to="/projects">• Portafolio</Link>
        </div>
        <div className="nav-item">
          <Link to="/about">• Sobre nosotros</Link>
        </div>
        <div className="nav-item">
          <Link to="/careers">• Carreras</Link>
        </div>
        <div className="nav-item">
          <Link to="/contact">• Contacto</Link>
        </div>
      </div>
    </div>
  );
};

export default Nav;
