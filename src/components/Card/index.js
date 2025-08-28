import { BsArrowRight } from 'react-icons/bs';
import styles from './Card.module.css';
import { FaHtml5, FaJs, FaReact } from "react-icons/fa";
import { Link } from 'react-router-dom';

function Card({ Titulo, Descricao, url }) {
  return (
    <section className={styles.card}>
      <h3>{Titulo}</h3>
      <p>{Descricao || "Sem descrição"}</p>
      <div className={styles.card_footer}>
        <div className={styles.card_icones}>
          <FaHtml5 />
          <FaReact />
          <FaJs />
        </div>
        <Link to={url || "#"} className={styles.card_button}>
          <BsArrowRight />
        </Link>
      </div>
    </section>
  );
}

export default Card;