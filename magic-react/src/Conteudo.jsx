import { useState } from 'react'
import "./Conteudo.css"

function Conteudo() {
    const [artigo,setArtigo] = useState("")

    function cliqueNoBotao() {
        setArtigo("I am a programmer; I work in the technology sector and have knowledge of other technologies.")
    }
    
    return (
        <main className='conteudo'>
            <section className='conteudo-textual'>
                <h2 className='titulo'>My name is @Victor.roberto</h2>
                <h3>i am web developer</h3>
                <button className='saiba-mais' onClick={cliqueNoBotao}>
                        saiba mais
                </button>
                <article>{artigo}</article>
            </section>
            <img className='foto' src="src/assets/programmer.png" alt="fundo pricipal" />
        </main>
    )
}

export default Conteudo