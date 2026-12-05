import { PiMicrophoneStageFill } from "react-icons/pi";

function Artists() {
    return (
        <section id="artists">
                    <h1>Наши артисты <PiMicrophoneStageFill />
                    </h1>
                   <p>Открой для себя мир любимой музыки!</p>

                        <div className="artists">

                            <div className="artist-card">

                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa4-gpCRvRX15mS4q5wgnASnh4qbzhpOeL6zX-j9LEBYDt_lgqCBB_Z3U&s=10"/>
                            <h2>Ariana Grande</h2>
                                <p>Pop Music</p>
                        </div>

                        <div className="artist-card">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRf5OTtMKvq77u0YNvP-pge2I5TI1NpRv6MFUcGkl2QbEgKhZopyEFegg&s=10"/>
                            <h2>Bruno Mars</h2>
                            <p>Pop / R&B</p>
                        </div>


                        <div className="artist-card">
                            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCVNnZz-Cflan7QJlxJZEr9xtpyBsJa-nEYupbXIgoTQ&s=10"/>
                            <h2>Taylor Swift</h2>
                            <p>Pop / Country</p>
                        </div>

                        <div className="artist-card">
                            <img src="https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da84ca7819b967852379704e954b"/>
                            <h2>The Weeknd</h2>
                            <p>R&B / Pop</p>
                        </div>


                        <div className="artist-card">
                             <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcThmW1xKT7dIrXDZbwMmoVWS9_5aQ2WksUUiBpJrYAfmxXahSGJpSxf-Cs&s=10"/>
                             <h2>JENNIE</h2>
                            <p>K-pop</p>
                         </div>



                        </div>




        </section>
    )
}
export default Artists;