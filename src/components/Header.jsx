import { RiMusicAiLine } from "react-icons/ri";
import { MdAttachMoney } from "react-icons/md";

import {Link} from 'react-router-dom'

function Header() {
    return (
        <header>
                <div className="logo">
                    <h1><RiMusicAiLine/>VIBE TICKETS</h1>
                      </div>
                    <nav>
                        <Link to="/">Главная</Link>
                        <Link to="/about">О нас</Link>
                        <Link to="/concerts">Концерты</Link>
                        <Link to="/artists">Артисты</Link>
                        <Link to="/contact">Контакты</Link>
                    </nav>
                        <Link to="/buy" className="header-btn">
                            Купить билеты <MdAttachMoney />
                        </Link>


        </header>
    )
}
export default Header;