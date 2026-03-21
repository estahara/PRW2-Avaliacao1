import React, { useState } from "react";
import './Formulario.css';
import CampoTexto from "../CampoTexto/CampoTexto";
import ListaSuspensaSecoes from "../ListaSuspensaSecoes/ListaSuspensaSecoes";
import ListaSuspensaMarcas from "../ListaSuspensaMarcas/ListaSuspensaMarcas";
import Botao from "../Botao/Botao";
import hp from '../../assets/marcas/hp.png'
import dell from '../../assets/marcas/DELL.png'
import asus from '../../assets/marcas/ASUS.png'
import positivo from '../../assets/marcas/positivo.png'
import xingling from '../../assets/marcas/xingling.png'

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

    const imagensMarca = {
        HP: hp, 
        DELL: dell,
        ASUS: asus,
        POSITIVO: positivo,
        XINGLING: xingling
    }

    const [area, setArea] = useState('Computadores');
    const [marca, setMarca] = useState('HP');
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [condicao, setCondicao] = useState('');


    const aoSalvar = (evento) => {
        evento.preventDefault()
        props.aoProdtCadastrado(
            {
                "marca" : marca,
                "secao" : area,
                "nome" : nome,
                "preco" : preco,
                "imagem" : imagensMarca[marca] || hp,
                "condicao" : condicao
            }
        )

        setNome('');
        setMarca('HP');
        setArea('Computadores');
        setCondicao('');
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

                <div className="radio-group">
                    <label className="radio-opcao">
                        <input
                            type="radio"
                            value="Novo"
                            checked={condicao === 'Novo'}
                            onChange={(e) => setCondicao(e.target.value)}
                        />
                        Novo
                    </label>

                    <label className="radio-opcao">
                        <input
                            type="radio"
                            value="Usado"
                            checked={condicao === 'Usado'}
                            onChange={(e) => setCondicao(e.target.value)}
                        />
                        Usado
                    </label>
                </div>


                <Botao>Inserir Produto</Botao>
            </form>
        </section>
    )
}

export default Formulario;