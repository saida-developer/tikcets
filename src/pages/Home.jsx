import { Link } from "react-router-dom"; import "./Home";
function Home() {
    return (
        <section id="home">
            <div className="container">
                <div className="home">
                <h2>WELCOME TO VIBE TICKETS</h2>
        <h1>
            Музыка объединяет.
            <br />
            Эмоции остаются.
        </h1>

        <p>
            Открой мир живой музыки, любимых артистов
            и незабываемых концертов.
        </p>

        <Link to="/concerts" className="home-btn">
            Смотреть концерты
        </Link>

        <Link to="/artists" className="home-btn2">
            Наши артисты
        </Link>
                </div>
    </div>
    </section>
); }
export default Home;