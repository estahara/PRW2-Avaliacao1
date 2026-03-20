import React from "react";
import './Lista.css';

const Lista = (props) => {

    return (

        <div className="lista">
            <h2>Lista de Produtos</h2>

            {props.objetos.map( (objeto, index) => (
                <div key={index}>
                    <strong>Nome:</strong> {objeto.secao} {objeto.marca} {objeto.nome} {objeto.preco} <br/>
                    <strong>Imagem:</strong> {objeto.imagem}<br/>
                    <hr />
                </div>
            ))}
        </div>
    )
}

export default Lista;