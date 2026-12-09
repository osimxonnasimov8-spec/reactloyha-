import React from 'react'
import "./about.css"
import icon2 from "../../assets/icon/icon2.svg"
import icon3 from "../../assets/icon/icon3.svg"
import icon4 from "../../assets/icon/icon4.svg"
import icon5 from "../../assets/icon/icon5.svg"
import icon6 from "../../assets/icon/icon6.svg"
import icon7 from "../../assets/icon/icon7.svg"
import img5 from "../../assets/img/img5.png"

const About = () => {
    return (
        <div className='about'>
            <div className="container">
                <div className="image-box">
                    <img src={icon2} alt="eror" />
                    <img src={icon3} alt="eror" />
                    <img src={icon4} alt="eror" />
                    <img src={icon5} alt="eror" />
                    <img src={icon6} alt="eror" />
                    <img src={icon7} alt="eror" />
                </div>

                <div className="content">
                    <div className='box2'>
                        <span className='box3'>Дополнительная скидка 10% </span>
                        <p>За подписку на наши новости</p>
                        <br />
                        <input type="text" placeholder='Дополнительная скидка 10% ' />
                        <div className="btn">
                            <button>Для мужчин</button>
                            <button>Для женщин</button>
                        </div>
                    </div>

                    <img src={img5} alt="eror" />
                </div>
            </div>
        </div>
    )
}

export default About
