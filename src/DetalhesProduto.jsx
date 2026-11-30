import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function DetalhesProduto() {
  const { id } = useParams();
  const [produto, setProduto] = useState(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function buscarProduto() {
      try {
        setProduto(null);
        setErro("");

        const resposta = await fetch("/produtos.json", {
          signal: controller.signal
        });

        if (!resposta.ok) {
          throw new Error("Falha na requisição.");
        }

        const dados = await resposta.json();
        const encontrado = dados.find((item) => item.id === Number(id));

        if (!encontrado) {
          setErro("Produto não encontrado.");
          return;
        }

        setProduto(encontrado);
      } catch (error) {
        if (error.name !== "AbortError") {
          setErro("Não foi possível carregar o produto.");
        }
      }
    }

    buscarProduto();

    return () => controller.abort();
  }, [id]);

  let conteudo;

  if (erro) {
    conteudo = <p>{erro}</p>;
  } else if (!produto) {
    conteudo = <p>Carregando...</p>;
  } else {
    conteudo = (
      <>
        <h2>{produto.nome}</h2>
        <img src={produto.imagem} alt={produto.nome} />
        <p>{produto.descricao}</p>
        <p>
          <strong>Preço:</strong> R$ {Number(produto.preco).toFixed(2).replace(".", ",")}
        </p>
        <p>
          <strong>Categoria:</strong> {produto.categoria}
        </p>
      </>
    );
  }

  return (
    <main className="detalhes-pagina">
      <div className="detalhes-cartao">
        {conteudo}
        <Link to="/">Voltar à loja</Link>
      </div>
    </main>
  );
}

export default DetalhesProduto;
