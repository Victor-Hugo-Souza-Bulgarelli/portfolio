import { BsArrowRight } from 'react-icons/bs';
import styles from './Card.module.css';
import { FaHtml5, FaJs, FaReact } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { FaCss3Alt } from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";


function Card({ Titulo, Descricao, url, linguagem}) {
  return (
    <section className={styles.card}>
      <h3>{Titulo}</h3>
      <p>{Descricao || "Sem descrição"}</p>
      <div className={styles.card_footer}>
        <div className={styles.card_icones}>
          {linguagem === 'HTML' && <FaHtml5 />}
          {linguagem === 'CSS' && <FaCss3Alt />}
          {linguagem === 'JavaScript' && <FaJs />}
          {linguagem === 'C#' && <TbBrandCSharp />
          }
          {Titulo.toLowerCase().includes('react') && <FaReact />}
        </div>
        <Link to={url || "#"} className={styles.card_button}>
          <BsArrowRight />
        </Link>
      </div>
    </section>
  );
}

export default Card;