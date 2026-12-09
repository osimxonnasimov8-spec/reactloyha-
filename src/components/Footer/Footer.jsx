import React from 'react'
import icon1 from "../../assets/icon/icon1.svg"
import icon8 from "../../assets/icon/icon8.svg"
import "./footer.css"

const Footer = () => {
    return (
        <div id='container'>
            <div id="content">
                <img src={icon1} alt="" />

                <div className="text-footer">
                    <p>Покупателям</p>
                    <p>- Доставка и оплата</p>
                    <p>- Вопросы и ответы</p>
                    <p>- Возврат товара</p>
                    <p>- Контакты</p>
                </div>

                <div className="text-footer">
                    <p>Покупателям</p>
                    <p>- Доставка и оплата</p>
                    <p>- Вопросы и ответы</p>
                    <p>- Возврат товара</p>
                    <p>- Контакты</p>
                </div>

                <div className="text-footer">
                    <p>Телефон: +7 999 999 99 99</p>
                    <img src={icon8} alt="" />
                    <p>visa && MUE</p>
                    <p>- Возврат товара</p>
                </div>
            </div>
        </div>
    )
}

export default Footer
