import { useEffect, useState } from 'react';
import styles from './Projetos.module.css';
import Card from '../../components/Card';
function Projetos() {
  const [repositorios, setRepositorios] = useState([]);

  useEffect(() => {
    const buscarRepositorios = async () => {
      const resposta = await fetch(
        'https://api.github.com/users/Victor-Hugo-Souza-Bulgarelli/repos'
      );
      const dados = await resposta.json();
      setRepositorios(dados);
    };
    buscarRepositorios();
  }, []);

  return (
    <section className={styles.projeto}>
      <h1>Meus Projetos</h1>

      {repositorios.length > 0 ? (
        <div className={styles.cardsContainer}>
          {repositorios.map((repos) => (
            <Card
              key={repos.id}
              Titulo={repos.name}
              Descricao={repos.description}
              url={repos.html_url}
              linguagem={repos.language}
            />
          ))}
        </div>
      ) : (
        <p>Carregando projetos...</p>
      )}

    </section>
  );
}

export default Projetos;
