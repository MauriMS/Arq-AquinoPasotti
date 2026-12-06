import React from 'react';
import './legales.css';
import { useLanguage } from '../Traduccion/languagecontext.jsx';
import Footer from '../components/Footer.jsx';
import CabeceraFija from '../components/CabeceraFija.jsx';

import logo from '../assets/logo3.jpg';
import { pdfLegales } from '../Data/legalesPdf.js';

function Legales() {
  const { t, lang } = useLanguage();
  const l = (key) => t(`legales.${key}`);

  return (
    <div className="legales-page page-con-footer">
      <CabeceraFija grupo="legales" titulo={l('title')} />
      <div className="legales-container">

        <div className="legales-content">


          <p className="legales-intro">{l('intro')}</p>

          <div className="legales-section">
            <h7>{l('s1Titulo')}</h7>
            <p>{l('s1Texto')}</p>
          </div>

          <div className="legales-section">
            <h7>{l('s2Titulo')}</h7>
            <p>{l('s2Texto')}</p>
          </div>

          <div className="legales-section">
            <h7>{l('s3Titulo')}</h7>
            <p>{l('s3Texto')}</p>
          </div>

          <footer className="legales-footer">
            <p>{l('footer')}</p>
          </footer>

          <a
            href={pdfLegales(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="legales-logo-link"
            aria-label="Aquino Pasotti - PDF"
          >
            <img src={logo} alt="Aquino Pasotti" className="legales-logo" />
          </a>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Legales;