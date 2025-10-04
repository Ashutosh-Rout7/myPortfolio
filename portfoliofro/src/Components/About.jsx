import React from "react";
import aboutImage from '../assets/about.jpg'

function About()
{
    return(
      <div className="h-screen bg-cover bg-center bg-[url('/src/assets/img2.jpg')]">

         <div>
          <h1 className="text-white font-bold text-3xl text-center p-5">About Me</h1>
          <p className="text-white text-center font-bold">Get to know more about my background,skills,and what drives me</p>
         </div>

         <div>
           <p className="text-white p-10">_____My background</p>
           <p className="text-white">I am Ashutosh, 
            a passionate and dedicated aspiring full-stack Java developer with hands-on <br/>
            experience in  Spring Boot, React, and DevOps technologies.<br/>
             I enjoy building robust and scalable web applications,<br/>
              from authentication systems to real-time chat apps,<br/>
               and I am constantly exploring new ways to optimize and deploy projects efficiently.<br/>
                Alongside development, I am keen on learning AWS, deployment strategies, <br/>
                and modern DevOps practices to ensure my applications are production-ready. <br/>
                Looking ahead, I aim to integrate AI and machine learning features into my projects <br/>
                and gain practical industry experience through offline internships, <br/>
                bridging my development skills with emerging technologies. <br/>
                My goal is to create impactful, user-friendly applications while continuously growing as a<br/>
                 versatile and innovative software engineer.</p>
         </div>
        
        <div>
            <div className="flex justify-end relative">
              <img 
                src={aboutImage} 
                alt="user" 
                className="w-40 h-40 md:w-64 md:h-64 lg:w-96 lg:h-96 object-cover absolute bottom-0 right-20  border-5 border-dashed hover:scale-101"
              />
            </div>
         </div>
      </div>
  );
}
export default About;