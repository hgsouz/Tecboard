import styles from "./CardEvento.module.css";

const CardEvento = ({ evento }) => {
  return (
    <div className={styles.cardEvento}>
      <img src={evento.capa} alt={evento.titulo} />

      <div className={styles.info}>
        <p className={styles.tag}>{evento.tema.nome}</p>
        <p className={styles.date}>{evento.data.toLocaleDateString("pt-BR")}</p>
        <h4 className={styles.titulo}>{evento.titulo}</h4>
      </div>
    </div>
  );
};

export default CardEvento;
