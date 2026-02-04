import "./App.css";
import Banner from "./components/Banner";
import EventForm from "./components/formulario/EventForm";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Tema from "./components/tema/Tema";
import CardEvento from "./components/cardEvento/CardEvento";

function App() {
  const temas = [
    {
      id: 1,
      nome: "front-end",
    },
    {
      id: 2,
      nome: "back-end",
    },
    {
      id: 3,
      nome: "devops",
    },
    {
      id: 4,
      nome: "inteligência-artificial",
    },
    {
      id: 5,
      nome: "data-science",
    },
    {
      id: 6,
      nome: "cloud",
    },
  ];

  const eventos = [
    {
      capa: "./Imagem1.png",
      tema: temas[0],
      data: new Date(),
      titulo: "Mulheres no Front",
    },
  ];

  return (
    <>
      <Header />

      <main>
        <Banner />

        <EventForm temas={temas} />

        {/* Através do map nós podemos percorrer um array e assim retornar algo de acordo com cada indice sendo renderizado. */}
        {/* Após definirmos o map para o nosso array devemos criar uma funcao que possuirá um item e esse item (podemos chamar de contador) vai ser renderizado até o final do array */}
        {temas.map(function (item) {
          return (
            // Ao renderizr cada item da lista ocorre um erro pois o navegador indica que cada filho deve ter um identificador, para isso usamos a prop "key" e nela integramos o "id" que foi definido anteriormente, assim caso haja mudanças o react renderiza apenas a mudança e não a lista completa.
            <section key={item.id}>
              <Tema tema={item} />
              <CardEvento evento={eventos[0]} />
            </section>
          );
        })}
      </main>

      <Footer />
    </>
  );
}

export default App;
