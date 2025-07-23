import './styles/Contact.css';
import contactData from '../api/Contact Us.json';
import Lottie from 'lottie-react';
import { Form } from 'react-router-dom';
import { memo } from 'react';

const Contact = memo(() => {

    const handleFormSubmit = (formData) => {
       const formDataInput = Object.fromEntries(formData.entries())
       console.log(formDataInput);
    }

    return (
        <section className='contact-section'>
            <div className='container grid grid-two-cols'>
                <Form method='POST' action={handleFormSubmit} className='contact-form'>
                    <h1 className='contact-heading'><span className='contact-name'>Contact </span>
                    Us</h1>
                    <input type='text' placeholder='Your Name' className='form-input' />
                    <input type='email' placeholder='Your Email' className='form-input' />
                    <textarea placeholder='Your Message' className='form-textarea'></textarea>
                    <button className='send-btn' type='submit'>
                          <div className="svg-wrapper-1">
                            <div className="svg-wrapper">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                width="24"
                                height="24"
                            >
                                <path fill="none" d="M0 0h24v24H0z"></path>
                                <path
                                fill="currentColor"
                                d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                                ></path>
                            </svg>
                            </div>
                        </div>
                        <span>Send Message</span>
                    </button>
                </Form>
                <div className='contact-image'>
                     <Lottie 
                             animationData={contactData}
                            loop
                            autoplay
                            className="banner-image lottie-animation"
                        />
                </div>
            </div>
        </section>
    );
})

export default Contact;
