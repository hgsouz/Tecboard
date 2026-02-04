import styles from "./EventForm.module.css";

const EventInput = ({ name, type, placeholder, label }) => {
  // const EventInput = ({ name, props, label }) => {
  return (
    <>
      <label htmlFor={name} className={styles.label}>
        {label}
      </label>

      {/* Ambos funcionam, porém ao invés de pegar parâmetro por parâmetro apenas utilizamos um */}
      <input
        className={styles.input}
        type={type}
        name={name}
        id={name}
        placeholder={placeholder}
      />

      {/* <input className={styles.input} {...props} /> */}
    </>
  );
};

export default EventInput;
