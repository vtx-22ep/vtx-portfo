import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './Projects.css'
import ProjectsCard from './ProjectsCard'
import gptuThum from '../../assets/images/Projects Img/GPTU-Thumbnail.png'
import test from '../../assets/images/Projects Img/test.png'
import test2 from '../../assets/images/Projects Img/test2.jpg'

const projectData = [
    {
        id: 1,
        image: gptuThum,
        title: "GPT Uthangarai",
        description: "A Static website that describes about the Govt. Polytechnic College, Uthangarai.",
        techUsed: "HTML - CSS - JS - PHP"
    },

    {
        id: 2,
        image: test,
        title: "GPT Uthangarai",
        description: "A Static website that describes about the Govt. Polytechnic College, Uthangarai.",
        techUsed: "HTML - CSS - JS - PHP"
    },

    {
        id: 3,
        image: test2,
        title: "GPT Uthangarai",
        description: "A Static website that describes about the Govt. Polytechnic College, Uthangarai.",
        techUsed: "HTML - CSS - JS - PHP"
    },

    {
        id: 4,
        image: test,
        title: "GPT Uthangarai",
        description: "A Static website that describes about the Govt. Polytechnic College, Uthangarai.",
        techUsed: "HTML - CSS - JS - PHP"
    }
]

const Projects = () => {

    return(
        <section className="projects page">
            <div className="container">
                <div className="project-content">
                    <h1 className="page-title">Projects</h1>

                    <div className="cards-row">
                        {projectData.map((projects) => (
                            <ProjectsCard 
                                img = {projects.image}
                                title = {projects.title}
                                description = {projects.description}
                                techUsed = {projects.techUsed}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Projects