import styles from "./EventForm.module.css";

const FormTitle = ({ titulo }) => {
  return (
    <>
      <h2 className={styles.title}>{titulo}</h2>
    </>
  );
};

export default FormTitle;
