import React from "react";
import './ContactHeder.css'
import { FaEnvelope, FaFacebook, FaGlobe, FaInstagram, FaPhone, FaTwitter } from "react-icons/fa6";
const ContactHeder = () => {
    return (
        <header className="header">
            <div className="header-content">
                <div className="contact-items">
                    <div className="item">
                        <div className="icon">
                            <FaEnvelope />
                        </div>
                        <div>
                            <h1>email adress</h1>
                            <p>ahmadalagi@gmail.com</p>
                        </div>
                    </div>
                    <div className="item">
                        <div className="icon">
                            <FaPhone className="" />
                        </div>
                        <div>
                            <h1>costumers services</h1>
                            <p>+963993119617</p>
                        </div>
                    </div>
                    <div className="item">
                        <div className="icon">
                            <FaGlobe className="" />
                        </div>
                        <div>
                            <h1>our location</h1>
                            <p>syria lattaia slounfeh</p>
                        </div>
                    </div>
                </div>
                <div className="social-icons">
                    <a href="" className="icon"><FaFacebook /></a>
                    <a href="" className="icon"><FaTwitter /></a>
                    <a href="" className="icon"> <FaInstagram /></a>
                </div>
            </div>
        </header>
    )
}

export default ContactHeder