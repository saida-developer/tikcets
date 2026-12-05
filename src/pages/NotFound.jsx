import { Link } from "react-router-dom";
function NotFound() {
    return (
            <div className="notfound">
                <h1>404</h1>
                <h2>Страница не найдена</h2>
                <p>Кажется, эта страница потерялась в мире музыки.</p>
        <Link to="/" className="notfound-btn">
            Вернуться на главную
        </Link>
    </div>
); }
export default NotFound;