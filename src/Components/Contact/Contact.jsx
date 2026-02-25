import React, { useRef } from "react";

import { LocomotiveScrollProvider } from "react-locomotive-scroll";

import transition from "../transition";

import "./Contact.css";

const Contact = () => {
  const containerRef = useRef(null);

  return (
    <LocomotiveScrollProvider
      options={{
        smooth: true,
        smartphone: {
          smooth: true,
        },
        tablet: {
          smooth: true,
        },
      }}
      watch={[]}
      containerRef={containerRef}
    >
      <section
        className="contact"
        data-scroll-container
        ref={containerRef}
        id="scroll-container"
      >
        <div className="contact-copy" data-scroll-section>
          <span>Consultas de proyectos</span>
          <br />
          <br />
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores,
            nam?
          </p>
          <br />
          <a href="#">contacto@boring.studio</a>
          <br />
          <br />
          <br />
          <p>Horario de atención : Lun–Vie, 10–18</p>
          <br />
          <br />
          <span>Redes</span>
          <br />
          <br />
          <a href="#">Twitter</a>
          <br />
          <a href="#">Instagram</a>
          <br />
          <a href="#">LinkedIn</a>
          <br />
          <br />
          <br />
          <span>Nuestro lugar de trabajo</span>
          <br />
          <br />
          <p>Toronto 0982</p>
          <p>Calle King 0912</p>
          <p>Toronto CA</p>
          <br />
          <span id="copyright">
            Diseños Inusuales es un estudio creativo <br /> Toronto, CA © 2023 TODOS LOS DERECHOS RESERVADOS.
          </span>
        </div>
      </section>
    </LocomotiveScrollProvider>
  );
};

export default transition(Contact);
