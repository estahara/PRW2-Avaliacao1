import React from "react";
import './ListaSuspensaMarcas.css';

const ListaSuspensaMarcas = (props) => {

    const aoEscolhido = (evento) => {
        props.aoAlterado(evento.target.value)
    }

    return (

        <div className="lista-suspensa-marcas">
            <label>{props.label}</label>
            <select value={props.valor} onChange={aoEscolhido}>
                {props.itens.map( item => <option key={item} value={item}> {item} </option>) }
            </select>
        </div>
        
    )
}

export default ListaSuspensaMarcas;