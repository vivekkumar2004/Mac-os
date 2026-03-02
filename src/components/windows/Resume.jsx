import React from 'react'
import MacWindows from './MacWindows'
import "./resume.scss"

const Resume = ({windowName, setWindow}) => {
  return (
    <MacWindows windowName = {windowName} setWindow = {setWindow}>
        <div className='resume-window'>
            <embed src="/VivekResume.pdf" frameborder="0"></embed>
        </div>
    </MacWindows>
  )
}

export default Resume;