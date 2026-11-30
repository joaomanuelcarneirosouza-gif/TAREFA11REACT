import { Link, Route, Routes } from "react-router-dom";
import DetalhesProduto from "./DetalhesProduto.jsx";
import Tarefas from "./Tarefas.jsx";
import Relogio from "./Relogio.jsx";

function formatarPreco(preco) {
  return preco.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function Carrinho({ produtos }) {
  return (
    <section className="cartao">
      <h2>Carrinho</h2>
      <ul>
        {produtos.map((produto) => (
          <li key={produto.id}>
            <h3>{produto.nome}</h3>
            <p>{formatarPreco(produto.preco)}</p>
            <Link to={`/produto/${produto.id}`}>Ver detalhes</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ListaDesejos({ produtos }) {
  return (
    <section className="cartao">
      <h2>Lista de Desejos</h2>
      <ul>
        {produtos.map((produto) => (
          <li key={produto.id}>
            <h3>{produto.nome}</h3>
            <p>{formatarPreco(produto.preco)}</p>
            <Link to={`/produto/${produto.id}`}>Ver detalhes</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HistoricoCompras({ produtos }) {
  return (
    <section className="cartao">
      <h2>Histórico de Compras</h2>
      <ul>
        {produtos.map((produto) => (
          <li key={produto.id}>
            <h3>{produto.nome}</h3>
            <p>{formatarPreco(produto.preco)}</p>
            <p>Comprado em {produto.data}</p>
            <Link to={`/produto/${produto.id}`}>Ver detalhes</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Loja() {
  const produtosCarrinho = [
    { id: 1, nome: "Mouse Gamer", preco: 89.9 },
    { id: 2, nome: "Teclado Mecânico", preco: 199.9 },
    { id: 3, nome: "Headset", preco: 149.9 }
  ];

  const produtosDesejados = [
    { id: 4, nome: "Monitor Gamer", preco: 899.9 },
    { id: 5, nome: "Placa de Vídeo", preco: 1899.9 }
  ];

  const produtosComprados = [
    { id: 6, nome: "Mousepad", preco: 39.9, data: "10/10/2026" },
    { id: 7, nome: "Webcam", preco: 129.9, data: "05/11/2026" }
  ];

  return (
    <main className="loja">
      <Carrinho produtos={produtosCarrinho} />
      <ListaDesejos produtos={produtosDesejados} />
      <HistoricoCompras produtos={produtosComprados} />
    </main>
  );
}

function App() {
  return (
    <>
      <header className="cabecalho">
        <h1>Minha Loja</h1>
      </header>
      <Routes>
        <Route path="/" element={<Loja />} />
        <Route path="/produto/:id" element={<DetalhesProduto />} />
        <Route path="/tarefas" element={<Tarefas />} />
        <Route path="/relogio" element={<Relogio />} />
        <Route path="*" element={<Loja />} />
      </Routes>
    </>
  );
}

export default App;
