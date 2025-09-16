import React from 'react'
import './About.css'
import about_img from '../../assets/g.png'
import play_icon from '../../assets/play-icon.png'

const About = () => {
  return (
    <div className='about'>
        <div className='about-left'>
            <img src ={about_img} alt="" className='about-img'/>
            <img src ={play_icon} alt="" className='play_icon'/>
        </div>
        <div className='about-right'>
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tomorrow's Leaders Today</h2>
            <p>The world is facing unprecedented and accelerated changes that are affecting every aspect of society,
including industry, national/regional governments,
communities and the environment. Major factors
behind the transformation include shifting population dynamics, globalization and advances in digital
sciences. The current paths that societies across the
globe are following are not sustainable. </p>
<p>In response,
the United Nations has introduced its 2030 agenda
cumulating in its 17 Sustainable Development Goals
(SDGs) aimed at leaving nobody behind. 
</p>
<p>The Japanese government has also created and is promoting
its vision of Society 5.0, which is a broad platform
for a digitalized society that is human-centric, placing importance on well-being through the use of
information and other scientific and technological
advances.
<p/>










</p>
        </div>



    </div>
  )
}

export default About