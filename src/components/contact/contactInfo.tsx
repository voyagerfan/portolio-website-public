import '../../styles/contact-info.css'

export const ContactInfo = ()=> {
    return (
        <div className='contact-info-container'>
            <a href="mailto:your-email-address@gmail.com">
                <div className='icon-text-container'>
                    <img className='gmail-icon' src='/images/gmail-icon.svg'/>
                    <span className='contact-label'>your email</span>
                </div>
            </a>
            <a href='your linkedin' target="_blank" rel="noopener noreferrer">
                <div className='icon-text-container'>
                    <img className='linkedin-icon' src='/images/in-logo.png' />
                    <span className='contact-label'>linkedin.com/in/yourlinkedin</span>
                </div>
            </a>
        </div>

    );
};