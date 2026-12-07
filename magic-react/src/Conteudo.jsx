import { useState } from 'react'
import "./Conteudo.css"

function Conteudo() {
    const [artigo,setArtigo] = useState("")

    function cliqueNoBotao() {
        setArtigo("Sou programador, trabalho 5 anos na area da tecnologia e tenho conhecimentos em outras tecnologias.")
    }
    
    return (
        <main className='conteudo'>
            <h1>Meu nome é Victor</h1>
            <h3>Sou programador</h3>
            <button className='saiba-mais' onClick={cliqueNoBotao}>
                    saiba mais
            </button>
            <article>{artigo}</article>
        </main>
    )
}

export default Conteudo