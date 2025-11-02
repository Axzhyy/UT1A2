import Testimonio from "./components/testimonio";

const testimonios = [
  {
    id: 1,
    nombre: "Persona adinerada 1",
    texto: "Es guapo, alto y siempre tiene una sonrisa de confianza.",
    imagen: "/img/personaadinerada1.webp",
    alt: "Hombre elegante sonriendo con traje oscuro"
  },
  {
    id: 2,
    nombre: "Persona adinerada 2",
    texto: "Tiene pinta de ser el típico que se enrolla que te cagas, pero cobra caro.",
    imagen: "/img/personaadinerada2.webp",
    alt: "Hombre con abrigo claro mirando a cámara con gesto serio"
  },
  {
    id: 3,
    nombre: "Persona adinerada 3",
    texto: "Es alto, habla con las manos y parece convencer a cualquiera.",
    imagen: "/img/personaadinerada3.webp",
    alt: "Hombre trajeado gesticulando mientras habla"
  },
  {
    id: 4,
    nombre: "Persona adinerada 4",
    texto: "Tiene pinta de genio loco que se enrolla que te cagas cuando empieza a hablar.",
    imagen: "/img/personaadinerada4.webp",
    alt: "Hombre con gafas y barba hablando apasionadamente"
  }
];

function App() {
  return (
    <main
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0f172a",
        gap: "24px",
        padding: "40px"
      }}
    >
      {testimonios.map((t) => (
        <Testimonio key={t.id} {...t} />
      ))}
    </main>
  );
}

export default App;
