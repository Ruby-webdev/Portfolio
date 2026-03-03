import { MdContactPhone } from "react-icons/md"
import "./Contact.css"
import React, { useRef, useState } from "react";
import "./Contact.css";

const Contact = () => {

    const nameRef = useRef(null);
    const emailRef = useRef(null);
    const messageRef = useRef(null);

    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        const name = nameRef.current.value;
        const email = emailRef.current.value;
        const message = messageRef.current.value;

        if (!name || !email || !message) {
            alert("Please fill all fields");
            return;
        }

        console.log({
            name,
            email,
            message
        });

        nameRef.current.value = "";
        emailRef.current.value = "";
        messageRef.current.value = "";

        setSuccess(true);

        setTimeout(() => {
            setSuccess(false);
        }, 3000);
    };

    return (
        <section className="contact-section" id="contact">
            <h2>Let's Build Something Amazing Together 🚀</h2>
            <div className="contact-container">
                <form className="contact-form" onSubmit={handleSubmit}>
                    <input type="text" placeholder="Your Name" ref={nameRef} />
                    <input type="email" placeholder="Your Email" ref={emailRef} />
                    <textarea placeholder="Your Message" rows="5" ref={messageRef}></textarea>
                    <button type="submit">Send Message </button>
                    {success && (
                        <p className="success-message">✅ Message sent successfully!</p>
                    )}
                </form>
                <div className="contact-info">
                    <h3>Contact Info</h3>
                    <p>📧<a href="mailto:rubysahoo372@gmail.com">rubysahoo372@gmail.com</a></p>
                    <p>📍 Odisha,India</p>
                    <p>🔗 <a href="https://github.com/Ruby-webdev" target="_blank" rel="noreferrer">GitHub</a></p>
                    <p>📞 +91 6370747104</p>
                </div>
            </div>
        </section>
    );
};



export default Contact