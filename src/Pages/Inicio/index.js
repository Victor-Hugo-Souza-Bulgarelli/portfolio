import ImagemCapa from "../../assets/ROCK IN MY VEINS.jpg";
import Botoes from "../../components/Botoes";
import "./inicio.css";   

export default function Inicio() {
  return (
    <section className="container">
      <div className="imagem">
        <img src={ImagemCapa} alt="Imagem de destaque" />
      </div>

      <div className="conteudo">
        <h1>
          Meu <span>Portfolio</span>
        </h1>
        <p>
          Bem-vindo ao meu portfólio! Aqui você encontrará uma seleção dos meus
          projetos, habilidades e experiências desenvolvidas ao longo da minha
          jornada. Cada trabalho reflete dedicação, aprendizado contínuo e
          paixão por criar soluções criativas e funcionais. Explore à vontade e
          conheça mais sobre o meu estilo, minha forma de trabalhar e o que posso
          oferecer em novos desafios.
        </p>

        <div className="botoes">
          <Botoes tipo="github" link="https://github.com/Victor-Hugo-Souza-Bulgarelli" />
          <Botoes tipo="linkedin" link="https://linkedin.com/in/seu-usuario" />
          <Botoes tipo="email" link="https://Gmail.google.com/mail/u/0/#inbox" />
        </div>
       
      </div>
      
    </section>
  );
}
