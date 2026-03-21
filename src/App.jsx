import React, { useState } from 'react';
import './App.css'
import Banner from './componentes/Banner/Banner'
import Formulario from './componentes/Formulario/Formulario';
import Area from './componentes/Area/Area';

function App() {

  

  const [produtos, setProdutos] = useState( [] )

  const adicionaProdt = (prodt) => {
    const listaNova = produtos.slice();
    listaNova.push(prodt)
    setProdutos( listaNova )
  }

  const areas = [
    {
      nome : 'Computadores',
      corPrimaria : '#57c278',
      corSecundaria : '#d9f7e9'
    },

    {
      nome : 'Acessórios',
      corPrimaria : '#82cffa',
      corSecundaria : '#e8f8ff'
    },

    {
      nome : 'Impressoras',
      corPrimaria : '#a6d157',
      corSecundaria : '#f0f8e2'
    },

    {
      nome : 'Games',
      corPrimaria : '#e06b69',
      corSecundaria : '#fde7e8'
    },

    {
      nome : 'Gadgets',
      corPrimaria : '#d874ba',
      corSecundaria : '#e9e0e0'
    }

  ]

  const listaAreas = areas.map(area => area.nome)

  return (

    <div>
      <Banner />
      <Formulario areas={listaAreas} aoProdtCadastrado={prodt => adicionaProdt(prodt)} />
      
      {areas.map(area => <Area key={area.nome}
                                nome={area.nome}
                                corPrimaria={area.corPrimaria}
                                corSecundaria={area.corSecundaria}
                                produtos={produtos.filter( prodt => prodt.secao === area.nome )}
                               />) }

    </div>
    

  );

}

export default App
