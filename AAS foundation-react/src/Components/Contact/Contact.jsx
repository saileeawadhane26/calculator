import React from 'react'
import './Contact.css'
import Msg_icon from '../../assets/msg-icon.png'
import Mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white_arrow.png'

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "6005140a-cc49-484c-a652-5190a4fac5ca");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };
  return (
    <div className='contact'>
        <div className='contact-col'>
            <h3> Send us a Message <img src={Msg_icon}  alt=""  /></h3>
            <p>Feel free to reach out through contact form or find our contact information below.</p>
            <ul>
              <li> <img src={Mail_icon}/>contact@ASSfOundation.dev</li>
              <li> <img src={phone_icon}/>+9876543210</li>
              <li> <img src={location_icon}/>Pardi,Nagpur Mahrashtra</li>
            </ul>
        </div>

        <div className='contact-col'>
          <form onSubmit={onSubmit}>
            <label> Your Name</label>
            <input type="text" name='name' placeholder='Enter your name'
            required/>
            <label>Phone Number</label>
             <input type="tel" name='phone' placeholder='Enter your mobile'
            required/>
        
            <label>Write your messages here</label>
            <textarea name="" rows="6" placeholder='Enter your message' required></textarea>
            <button className='btn dark-btn'> Submit Now<img src={white_arrow} alt=""/></button>
          </form>
          <span>{result}</span>

        </div>
    </div>
  )
}

export default Contact