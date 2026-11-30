import { useEffect, useState } from "react";

function Relogio() {
  const [hora, setHora] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setHora(new Date());
    }, 1000);

    return () => clearInterval(intervalo);
  }, []);

  return (
    <main className="relogio-pagina">
      <section className="cartao">
        <h2>Hora atual</h2>
        <p className="relogio-hora">{hora.toLocaleTimeString("pt-BR")}</p>
      </section>
    </main>
  );
}

export default Relogio;
