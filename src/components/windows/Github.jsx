import React from 'react'
import MacWindows from "./MacWindows"
import githubData from "../../assets/github.json"
import "./github.scss"

const GiftCard = ({ data = {id:1, image: "", title: "", description: "", tags:[],repoLink:"",demoLink:""}}) => {

    return <div className='card'>

    <img src={data.image} alt="" />
    <h1>{data.title}</h1>
    <p>{data.description}</p>

    <div className="tags">
        {
            data.tags.map((tag)=>
            (
                <p className='tag'> {tag} </p>
            ))
        }
    </div>

    <div className='urls'>
        <a href={data.repoLink}>Repository</a>
        {data.demoLink && <a href={data.demoLink}>DemoLink</a>}
    </div>

    </div>
}

const Github = ({windowName, setWindow}) => {
  return (
    <MacWindows windowName = {windowName} setWindow = {setWindow}>
        <div className='cards'>
            { githubData.map(project =>{
                return <GiftCard data={project} />
            }) }
        </div>

    </MacWindows>
  )
}

export default Github