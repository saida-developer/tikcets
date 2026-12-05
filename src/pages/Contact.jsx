import { BsTelephonePlusFill } from "react-icons/bs";

import {useState} from 'react';


function Contact() {
    const [sent, setSent] = useState(false);
    return (
        <section id="contact">
        <div className="container">

            <div className="contact">
                <h1>Свяжитесь с нами <BsTelephonePlusFill />
                </h1>

                <p>
                    Если у вас есть вопросы, мы всегда готовы помочь.
                </p>
            </div>

            <div className="contacts">
                <h2>Наши контакты</h2>
                <p>Email: vibetickets@gmail.com</p>
                <p>Instagram: @vibetickets</p>
                <p>Telegram: @vibetickets</p>
            </div>

            {!sent ? (
                <>
                    <input type="text" placeholder="Ваше имя" />
                    <input type="email" placeholder="Ваш email" />
                    <textarea placeholder="Ваше сообщение"></textarea>
                    <button onClick={() => setSent(true)}>
                        Отправить
                    </button>
                </>
            ) : ( <h3>Спасибо за ваше сообщение! 💜</h3> )}
        </div>

    </section>
); }
export default Contact;