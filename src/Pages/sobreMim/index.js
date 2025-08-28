
import "../../Pages/sobreMim/sobreMim.css"; // import normal de CSS
import PostModelo from "../../components/PostModelo";
import fotoCapa from "../../assets/IMagem legal em 1080p.jpeg";
import { FaHtml5, FaReact, FaJs } from 'react-icons/fa';
function SobreMim() {
  return (
    <PostModelo>

      <section className="container">
        <div>
          <img src={fotoCapa} alt="Foto de capa" className="imagem" width="630" height="680"/>
        </div>
        
        <div className="conteudo">
        <h1>
          Olá, eu sou <span>Victor</span>
        </h1>
          <p>
          Sou estudante do ensino médio e tenho grande interesse pela área de tecnologia.
           Sempre gostei de explorar como as coisas funcionam e encontrei na TI
           uma forma de unir curiosidade, criatividade e aprendizado constante.
           Estou fazendo cursos na área para desenvolver minhas habilidades e me preparar
          para novos desafios. Gosto de aprender, experimentar novas ferramentas e acredito que a
           tecnologia pode transformar ideias em soluções inovadoras.
          </p>
          <div className="card_icones ">
             <FaHtml5 />
              <FaReact />
              <FaJs />
          </div>
        </div>
      </section>

    </PostModelo>
  
  );
}

export default SobreMim;