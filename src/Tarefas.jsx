import { useEffect, useState } from "react";

function Tarefas() {
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarTarefas() {
      try {
        const resposta = await fetch("https://jsonplaceholder.typicode.com/todos");

        if (!resposta.ok) {
          throw new Error("Falha na requisição.");
        }

        const dados = await resposta.json();
        setTarefas(dados.slice(0, 10));
      } catch {
        setErro("Não foi possível carregar as tarefas.");
      } finally {
        setCarregando(false);
      }
    }

    carregarTarefas();
  }, []);

  let conteudo;

  if (carregando) {
    conteudo = <p>Carregando tarefas...</p>;
  } else if (erro) {
    conteudo = <p>{erro}</p>;
  } else {
    conteudo = (
      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.id}>
            <h3>{tarefa.title}</h3>
            <p>{tarefa.completed ? "Concluída" : "Pendente"}</p>
          </li>
        ))}
      </ul>
    );
  }

  return (
    <main className="tarefas-pagina">
      <section className="cartao">
        <h2>Tarefas</h2>
        {conteudo}
      </section>
    </main>
  );
}

export default Tarefas;
