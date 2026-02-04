import styles from "./ListaSuspensa.module.css";

const ListaSuspensa = ({ itens }) => {
  return (
    <div className={styles.lista}>
      <label name="ListaSuspensa" htmlFor="ListaSuspensa">
        Tema do evento
      </label>

      <select
        className={styles.opcoes}
        name="lista-suspensa"
        id="lista-suspensa"
        defaultValue=""
      >
        <option value="" disabled>
          Selecione uma opção
        </option>
        {itens.map(function (item) {
          return (
            <>
              <option key={item.id} value={item.id}>
                {item.nome}
              </option>
            </>
          );
        })}
      </select>
    </div>
  );
};

export default ListaSuspensa;
