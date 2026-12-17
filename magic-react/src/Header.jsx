import './Header.css'

// tecnica map: () => {} <li><a href="" target="_blank">  </a></li>
function Header() {
    let links = ["Home", "About me", "Projects", "Test"]

    return (
        <header className='header'>
            <h1>Victor Roberto</h1>
            <ul className='links'>
                {
                    links.map((menu) => {
                        return <li><a href="" target="_blank"> {menu} </a></li>
                    })
                }
            </ul>
        </header>
    )
}

export default Header