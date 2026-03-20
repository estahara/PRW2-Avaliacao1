import React, { useState } from "react";
import './Formulario.css';
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensaSecoes from "../ListaSuspensaSecoes/ListaSuspensaSecoes";
import ListaSuspensaMarcas from "../ListaSuspensaMarcas/ListaSuspensaMarcas";
import Botao from "../Botao/Botao";

const Formulario = (props) => {

    const secoes = [
        'Computadores',
        'Acessórios',
        'Impressoras',
        'Games',
        'Gadgets'
    ]

    const marcas = [
        'HP',
        'POSITIVO',
        'XINGLING',
        'ASUS',
        'DELL'
    ]

    const [area, setArea] = useState('Computadores');
    const [marca, setMarca] = useState('HP');
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [imagem, setImagem] = useState('');


    const aoSalvar = (evento) => {
        evento.preventDefault()
        props.aoProdtCadastrado(
            {
                "marca" : marca,
                "secao" : area,
                "nome" : nome,
                "preco" : preco,
                "imagem" : imagem
            }
        )
        setNome('');
        setMarca('');
        setImagem('');
        setArea('Computadores');
    }

    return (
        <section className="formulario">

            <form onSubmit={aoSalvar}>

                <h2>Dados dos Produtos:</h2>

                <ListaSuspensaMarcas
                    label="Marcas"
                    itens={marcas}
                    valor={marca}
                    aoAlterado={valor => setMarca(valor)}
                />

                <ListaSuspensaSecoes
                    label="Seções"
                    itens={props.areas}
                    valor={area}
                    aoAlterado={valor => setArea(valor)}
                />

                <CampoTexto
                    label="Nome"
                    placeholder="Digite o nome do produto"
                    valor={nome}
                    aoAlterado={valor => setNome(valor)}
                />

                <CampoTexto
                    label="Preço"
                    placeholder="Digite o preço do produto"
                    valor={preco}
                    aoAlterado={valor => setPreco(valor)}
                />

                <CampoTexto
                    label="Imagem"
                    placeholder="Digite o endereço da imagem"
                    valor={imagem}
                    aoAlterado={valor => setImagem(valor)}
                />


                <Botao>Inserir Produto</Botao>
            </form>
        </section>
    )
}

export default Formulario;