import styles from "./Tema.module.css";

const Temas = ({ tema }) => {
  return (
    <>
      <h3 className={styles.tituloTema}>{tema.nome}</h3>
    </>
  );
};

export default Temas;
