import react from "react";
import { Link } from "react-router-dom";
import './Footer.css'
import { FaLocationDot, FaWhatsapp, FaWheatAwn } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="upper-content">
                        <div className="col">
                            <div className="logo">
                                <h1>Fitness<span>4</span>u</h1>
                            </div>
                            <p>your comprehensive guide in the world of of fitness and sports provides everything you need to organize your diet and daily activity and improve your health and appearance of your body</p>
                        </div>
                        <div className="col">
                            <h1 className="col-title">quick links</h1>
                            <ul className="menu">
                                <Link to='/'><li>Home</li></Link>
                                <Link to='exersices'><li>exersices</li></Link>
                                <Link to=''><li>workout plans</li></Link>
                                <Link to=''><li>nutrition</li></Link>
                                <Link to=''><li>blog</li></Link>
                                <Link to=''><li>contac</li></Link>
                            </ul>
                        </div>
                        <div className="col">
                            <h1 className="col-title">contact us</h1>
                            <ul className="menu">
                                <li><a href=""><FaLocationDot className="icon"/>syria , lattakia</a></li>
                                <li><a href=""><FaPhone className="icon"/>+963993119617</a></li>
                                <li><a href=""><FaWhatsapp  className="icon"/>whatsApp</a></li>
                                <li><a href=""><FaFacebookF className="icon"/>facebook</a></li>
                                <li><a href=""><FaInstagram className="icon"/>insatgram</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="lower-content">
                        <ul className="footer-menu">

                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer