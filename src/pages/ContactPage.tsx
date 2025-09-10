import { FeedbackForm } from "../components/contact/tallyform"
import { ContactInfo } from "../components/contact/contactInfo"
import '../styles/contact-page.css'

export const Contact = () => (
    <div className="contact-page-container">
        <div className="contact-page-section">
            <h2>Lorem Ispem</h2>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</p>
            <ContactInfo />
        </div>
        <div className="contact-page-section">
            <h2>Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.</h2>
            <FeedbackForm />
        </div>
    </div>
)