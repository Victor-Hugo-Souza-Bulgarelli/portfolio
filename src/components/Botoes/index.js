import React from "react";
import styles from "./Botoes.module.css"; 
import GitHub from '../../assets/GitHub.png';
import Email from '../../assets/Email.png';
import LinkedIn from '../../assets/LinkedIn.png';

function Botoes({ tipo, link }) {
  const icones = {
    github: GitHub,
    linkedin: LinkedIn,
    email: Email,
  };

  const textos = {
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "E-mail",
  };

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.botaoSocial} 
    >
      <img src={icones[tipo]} alt={textos[tipo]} className={styles.icone} />
      <span>{textos[tipo]}</span>
    </a>
  );
}

export default Botoes;