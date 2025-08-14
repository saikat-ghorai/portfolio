import "./Contact.css"
import { contactInfo } from "../../assets/data"
import ContactCard from "../../ui/ContactCard"
import { RiMailSendFill } from "react-icons/ri";

const Contact = () => {
    return (
        <section id="contact">
            <div className="section__wrapper">
                <div className="pyramid__container"></div>
                <div className="card contact__group">
                    <div>
                        <h3 className="title">
                            Let's <span className="shine">Connect</span>
                        </h3>
                        <div className="contact__options">
                            {
                                contactInfo.map((contact, index) => (
                                    <ContactCard data={contact} key={index} />
                                ))
                            }
                        </div>
                    </div>
                    <form >
                        <input type="text" placeholder="Name" name="name" required />
                        <input type="email" placeholder="Email" name="email" required />
                        <textarea name="message" rows={7} placeholder="Message"></textarea>
                        <button className="btn flex__center submit__btn">
                            <span>Send</span>
                            <div className="icon"><RiMailSendFill /></div>
                        </button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact