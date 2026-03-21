import React from "react";
import './Area.css';
import Produto from "../Produto/Produto";

const Area = (props) => {

    const corDeFundo = { backgroundColor : props.corSecundaria }
    const corSublinhado = { borderColor : props.corPrimaria }

    return (

        (props.produtos.length > 0) ? <section className="area" style={ corDeFundo }>

            <h3 style={ corSublinhado }>{props.nome}</h3>
            
            <div className="produtos">
                {props.produtos.map( prodt => <Produto
                                                key={prodt.nome}
                                                nome={prodt.nome}
                                                marca={prodt.marca}
                                                preco={prodt.preco}
                                                imagem={prodt.imagem}
                                                condicao={[prodt.condicao]}
                                            /> )}
            </div>
            

        </section>

        : ''
    )
}

export default Area;
