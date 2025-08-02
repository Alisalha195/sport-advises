import React, { useState } from "react";
import './ContactUs.css';
import Hero from "../../Component/Hero/Hero";
import ContactHeder from "./ContactHeder/ContactHeder";
import ContactBox from "./ContactBox/ContactBox";
import CommonQuestions from "../../Component/CommonQuestions/CommonQuestions";
const ContactUs = () => {
    
    return (
        <div>
            <Hero
                title={'contact us'}
                paragraph={'we are here to answer all your inquiries about sport an nutrition'}
            />
            <div className="contact-us section">
                <div className="section-container">
                    <div className="section-content">
                       <ContactHeder/>
                        <ContactBox/>
                         <CommonQuestions goal={'support and cunsolt'}/>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default ContactUs