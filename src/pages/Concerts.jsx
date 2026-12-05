import Artists from "./Artists";

function Concerts () {
    return (
        <section id="concerts">
                    <h1>Ближайшие концерты</h1>
                    <p className="concert-text">Самые ожидаемые музыкальные события 2026–2027 годов — в одном месте.
                        Выбирай, вдохновляйся и открывай мир живой музыки.</p>

            <div className="concerts">

            <div className="concerts-card">
                    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7cCPerxzmxzAzGbeVrTCev3RDipZRUaVHBJ73DsNs2Q&s"/>
                    <h2>Stray Kids</h2>
                    <p>2026-27 World Tour</p>
                </div>


                   <div className="concerts-card">
                       <img src="https://ktswblog.net/wp-content/uploads/2026/09/Unknown-26.png"/>
                       <h2>Lana Del Rey</h2>
                       <p>2027 Tour in Europe</p>
                   </div>

                 <div className="concerts-card">
                     <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_0ukT6VJCrCkOUZPN_lm0h7UPUZind6b9SVJRMk3ckw&s=10"/>
                     <h2>JENNIE</h2>
                     <p>2027 tour to the USA</p>
                 </div>

                 <div className="concerts-card">
                     <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzfBL10TJTh1Rcn8kEnW-Hm-e7Qj-iQA1LVGFl9AAVEQ&s=10"/>
                     <h2>The Weeknd</h2>
                     <p>2026-27 tour in Asia and the USA</p>
                 </div>




            </div>

        </section>
    )
}
export default Concerts;