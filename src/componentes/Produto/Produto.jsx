import React from "react";
import './Produto.css';

const Produto = ( { nome, imagem, marca, preco}) => {

    return (
        <div className="descricao">

            <div className="cabecalho">
                <img src={imagem} alt={nome} />
            </div>

            <div className="rodape">
                <h4>{nome}</h4>
                <h5>{marca}</h5>
                <h6>{preco}</h6>
            </div>
        </div>
    )
}

export default Produto;