import './About.css'
import dcglogo from '../../assets/images/DCG/dcglogo2.jpeg'
import memberCard from '../../assets/images/DCG/DCG91422-0044 Member Card.png'

const About = () => {
    return(
        <section className="about-me page">
            <div className="container">
                <div className="about-content">
                    <h1 className="page-title">About me</h1>

                    <div className="row">
                        <div className="col1">
                            <h2>Who I am?</h2>
                            <h3>
                                I'm Vignesh Thilagaraj, better known as VTX-22EP.
                            </h3>
                            <p>
                                I am a Computer Science and Engineering student at Government College of Engineering, Srirangam, 
                                with a strong interest in computer networks, cybersecurity, Linux, and problem-solving.
                                I enjoy understanding how things work, exploring technologies beyond the classroom, and turning 
                                what I learn into practical projects. My current goal is to build a strong foundation in networking 
                                and computing and eventually grow into a cybersecurity professional.
                            </p>
                        </div>
                        <div className="col2">
                            <h2>Why Cybersecurity?</h2>
                            <p>
                                Computers have become an essential part of almost every field, and as our dependence on technology 
                                grows, so does the importance of protecting it. <br /><br />
                                That growing relationship between technology and security is what drew me toward cybersecurity. 
                                I became interested not only in how systems work, but also in how they can be attacked, where they 
                                can fail, and how they can be protected. <br /><br />
                                This is why I am currently focusing on strengthening my foundations in computer networks, Linux, 
                                and cybersecurity while continuing to develop my problem-solving and software development skills.
                            </p>
                        </div>
                    </div>

                    {/* <div className="custom-line"></div>

                    <h2>My Journey</h2>
                    <div className="row">
                        <div className="col1">
                            <h3>How it starts?</h3>
                            <p>
                                My journey with computers began when I was around 10 years old, in the early days of 5th standard. 
                                My uncle, <b>Ragu (Navaneedharan)</b>, was the person who introduced me to computers. He taught me how to 
                                turn on a computer and even showed me how to refresh Windows. <br /><br />
                                At that age, something as simple as right-clicking and selecting "Refresh" felt exciting enough for 
                                me to do it every day — even when I had no idea why I was doing it.
                            </p>
                        </div>
                        <div className="col2">
                            <h3>My first achievement</h3>
                            <p>
                                When I got the opportunity to use his computer, I opened MS Paint and created a house using 
                                simple geometric shapes — squares, triangles, and circles — and filled it with as many colours as I 
                                could. At the age of 10, that little drawing felt like a major achievement.
                            </p>
                        </div>
                    </div>

                    <div className="custom-line"></div>

                    <h3>When Curiosity Met Opportunity.</h3>

                    <div className="row">
                        <div className="col1">
                            <p>
                                After my first introduction to computers by my uncle, I didn't get another opportunity to use one 
                                for quite some time. I still remember how fascinated I was whenever I saw someone using a computer 
                                or laptop. I would look at them in amazement, thinking, <b>"Wow, he's using a computer!"</b> 
                                Even though I was deeply curious about computers, I could only admire them from a distance because 
                                I didn't have access to one.
                            </p>
                            <p>
                                Everything began to change around 2018-2019, when the Tamil Nadu Government's laptop distribution 
                                scheme, commonly known as the <b>"Amma Laptop"</b> Scheme, brought our family's first laptop home. 
                                My brother was studying in 11th standard at that time and received a laptop through the government 
                                scheme introduced under former Chief Minister Selvi J. Jayalalithaa.
                            </p>
                        </div>
                        <div className="col2">
                            <p>
                                For me, that laptop was much more than a device. It was my first real opportunity to explore the 
                                world I had admired for so long. I could finally interact with a computer, experiment with 
                                applications, discover new things, and satisfy some of my curiosity through hands-on experience.
                            </p>
                            <p>
                                That laptop became one of the strongest turning points in my life, transforming my admiration 
                                for computers into a genuine passion and influencing my decision to build my career around computers 
                                and technology.
                            </p>
                            <p>
                                <b>
                                    "Around 10th standard, I took my first steps into web development through YouTube, starting with HTML and CSS."
                                </b>
                            </p>
                        </div>
                    </div> */}

                    <div className="custom-line"></div>

                    <h2>What is VTX-22EP?</h2>
                    <h3>VTX-22EP isn't just a username. It represents the way I see myself.</h3>
                    <p>
                        During my 10th standard, a conversation with my friend <b>Sriram</b> sparked my curiosity about astrophysics. 
                        He asked me a question: <b>"How can stars keep burning in space without oxygen?"</b> At that time, we both 
                        believed that stars burned like ordinary fires, and the question made us wonder how it was possible. 
                        Although our assumption was scientifically incorrect, that very question sparked my curiosity about 
                        space and the universe. Later, I learned that stars don't burn through ordinary combustion; they 
                        produce energy through nuclear fusion. <b>What began as a misconception became the starting point of my 
                        interest in astrophysics.</b>
                    </p>
                    <p>
                        As I explored astrophysics further, I became fascinated by how researchers use alphanumeric 
                        designations to identify celestial objects. This inspired me to create an identity of my own using 
                        letters and numbers — something short, unique, and meaningful, reflecting my curiosity and 
                        personality. That idea eventually led to the creation of <b>VTX-22EP.</b>
                    </p>

                    <div className="row vtx-meaning">
                        <div className="col1">
                            <p>
                                <b>VT <span>-</span> Vignesh Thilagaraj</b><br />
                                It is the first letter of my first and last name.
                            </p>
                            <p>
                                <b>X <span>-</span> Exploring the Unknown</b><br />
                                I have always been interested in multiple fields and curious about things I don't yet 
                                understand. X represents that curiosity and my willingness to explore beyond a single 
                                discipline.
                            </p>
                            <p>
                                <b>22 <span>-</span> The Beginning</b><br />
                                2022 marks the year I took my first major step toward a career in computing by joining 
                                Diploma in Computer Engineering.
                            </p>
                        </div>
                        <div className="col2">
                            <p>
                                <b>E <span>-</span> Evolving</b><br />
                                A reminder to become better than I was yesterday — continuously learning, improving, and evolving.
                            </p>
                            <p>
                                <b>P <span>-</span> Productive</b><br />
                                A reminder to turn knowledge and time into meaningful work.
                            </p>
                            <p>
                                <b>VTX<span>-</span>22EP</b><br />
                                Vignesh Thilagaraj, always Exploring the Unknown, took his first step toward his career in 2022, constantly Evolving, and striving to remain Productive every day.
                            </p>
                        </div>
                    </div>

                    <div className="custom-line"></div>

                    <h2>Member of DCG91422</h2>
                    <h3>DEF CON Group Coimbatore 91422</h3>
                    <div className="row dcgrow">
                        <div className="col1 dcgcol">
                            <div className="dcglogo">
                                <img src={dcglogo} alt="DCG Coimbatore" />
                            </div>
                            <div className="aboutdcg">
                                <p>
                                    Active member of Coimbatore's official DEF CON Group, a volunteer-run cybersecurity 
                                    community dedicated to ethical hacking and security research. I regularly participate in 
                                    hands-on workshops, Capture The Flag (CTF) challenges, and technical sessions to sharpen 
                                    my defensive and offensive security skills while collaborating with fellow researchers.
                                </p>
                                <div className="dcgbtn">
                                    <div className="btn">
                                        <a href="https://www.dcg91422.org/" target="_blank">dcg91422.org</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col2">
                            <div className="memberCard">
                                <img src={memberCard} alt="Member ID: DCG91422-0044" />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default About