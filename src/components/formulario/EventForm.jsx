import Botao from "./Botao";
import styles from "./EventForm.module.css";
import EventInput from "./EventInput";
import FormTitle from "./FormTitle";
import ListaSuspensa from "./ListaSuspensa";

const EventForm = ({ temas }) => {
  const handle = (formData) => {
    console.log("criar evento", formData);
  };

  return (
    <>
      <form action={handle} className={styles.form}>
        <FormTitle titulo={"Preencha para criar evento:"} />

        <EventInput
          label={"Qual o nome do evento?"}
          name={"name"}
          type={"text"}
          placeholder={"Summer dev hits"}
        />

        <EventInput
          label={"Qual a URL da capa do evento?"}
          name={"capa"}
          type={"text"}
          placeholder={"https://...."}
        />

        <EventInput label={"Data do evento"} name={"date"} type={"date"} />
        <div>
          <ListaSuspensa itens={temas} />
        </div>

        <div className={styles.acoes}>
          <Botao />
        </div>
      </form>
    </>
  );
};

export default EventForm;
