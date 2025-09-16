import React from 'react'
import './Programs.css'
import program_1 from '../../assets/program_1.png'
import program_2 from '../../assets/program_2.png'
import program_3 from '../../assets/program_3.png'
import program_icon1 from '../../assets/program_icon1.png'
import program_icon2 from '../../assets/program_icon2.png'
import program_icon3 from '../../assets/program_icon3.png'
import girl1 from '../../assets/girl1.png'
import boy from '../../assets/boy.png'
import girl4 from '../../assets/girl4.png'

const Programs = () => {
  return (
    <div className='programs'>
        <div className='program'>
            <img src = {girl1} alt=""/>
            <div className='caption'>
              <img src ={program_icon1} alt="" />
              <p>Graduation Degree</p>
            </div>
        </div>

        <div className='program'>
            <img src = {boy} alt=""/>
            <div className='caption'>
              <img src ={program_icon2} alt="" />
              <p>Masters Degree</p>
            </div>
        </div>

        <div className='program'>
            <img src = {girl4} alt=""/>
            <div className='caption'>
              <img src ={program_icon3} alt="" />
              <p> Post Graduation Degree</p>
            </div>
        </div>
    </div>
  )
}

export default Programs