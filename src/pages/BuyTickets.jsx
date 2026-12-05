import {useState} from "react";

function BuyTickets() {
    const[booked, setBooked] = useState(false);
    return (
        <section id="buy">
            <div className="container">
                <div className="buy">

                <h1>Купить билеты</h1>
                <p>Выберите концерт и забронируйте билеты!</p>
        <div className="buy">
            <h2>Бронирование билетов</h2>

            <input type="text" placeholder="Ваше имя" />
            <input type="email" placeholder="Ваш email" />


            <select>
                <option>Stray Kids</option>
                <option>Lana Del Rey</option>
                <option>The Weeknd</option>
                <option>JENNIE</option>
            </select>


            <select>
                <option>1 билет</option>
                <option>2 билета</option>
                <option>3 билета</option>
                <option>4 билета</option>
            </select>

           <br/>

            <button onClick={() => setBooked(true)}>
                {booked ? "Забронировано" : "Забронировать"}
            </button>

        </div>
    </div>
            </div>
    </section>
); }
export default BuyTickets;