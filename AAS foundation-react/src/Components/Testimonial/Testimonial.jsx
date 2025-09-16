import React, { useRef } from 'react'
import './Testimonial.css'
import sayali from '../../assets/sayali.png'
import sayali2 from '../../assets/sayali2.png'
import riru1 from '../../assets/riru1.png'
import riru2 from '../../assets/riru2.png'
import riru3 from '../../assets/riru3.png'
import riru4 from '../../assets/riru4.png'



const Testimonial = () => {

  const slider = useRef();
  let tx = 0;
  if (tx > -50){
    tx -= 25 ;
  }

const slideForward = () =>{
  if (tx > -50){
    tx -= 25 ;
  }
  slider.current.style.transform =`translateX(${tx}%)`;

}
const slideBackward = () =>{
  if (tx < 0){
    tx += 25 ;
  }
  slider.current.style.transform =`translateX(${tx}%)`;
  
}

  return (
    <div className='testimonials'>
      <img src={sayali} alt="" className='next-btn' onClick=
      {slideForward} />
      <img src={sayali2} alt="" className='back-btn'onClick=
      {slideBackward} /> 
      <div className="slider">
        <ul ref = {slider}>
          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src= {riru1} alt="" />
                <div>
                     <h3>Sailee </h3>
                     <span> AAS Foundation ,Nagpur</span>
                </div>
              </div>
              <p>Choosing to pursue my education at Ass Foundation was one of the best decision I've ever made. The staff is so supportative and  totally expert in their own fields.</p>

            </div>
          </li>

          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src= {riru2} alt="" />
                <div>
                     <h3>Saurabh</h3>
                     <span> AAS Foundation ,Nagpur</span>
                </div>
              </div>
              <p>Choosing to pursue my education at Ass Foundation was one of the best decision I've ever made. The staff is so supportative and  totally expert in their own fields.</p>
            </div>
          </li>

          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src= {riru3} alt="" />
                <div>
                     <h3>Utkarsha </h3>
                     <span> AAS Foundation ,Nagpur</span>
                </div>
              </div>
              <p>Choosing to pursue my education at Ass Foundation was one of the best decision I've ever made. The supportative Community, and staff is totally expert in the own fields.</p>

            </div>
          </li>

          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src= {riru4} alt="" />
                <div>
                     <h3>Riru</h3>
                     <span> ASS Foundation ,Nagpur</span>
                </div>
              </div>
              <p>Choosing to pursue my education at Ass Foundation was one of the best decision I've ever made. The supportative Community, and staff is totally expert in the own fields.</p>

            </div>
          </li>

          <li>
            <div className='slide'>
              <div className='user-info'>
                <img src= {riru2} alt="" />
                <div>
                     <h3>Siri</h3>
                     <span> ASS Foundation ,Nagpur</span>
                </div>
              </div>
              <p>Choosing to pursue my education at Ass Foundation was one of the best decision I've ever made. The supportative Community, and staff is totally expert in the own fields.</p>

            </div>
          </li>
        </ul>
      </div>
    </div>

  )
}

export default Testimonial