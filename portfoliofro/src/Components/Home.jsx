import React from "react";
import {Typewriter} from 'react-simple-typewriter';
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { CgMail } from "react-icons/cg";
import userImage from '../assets/user.jpg';


function Home()
{
    return(
      <div className="h-screen bg-cover bg-center bg-[url('/src/assets/img1.jpg')]">

         <div>
           <h1 className="text-4xl font-bold text-white p-8">I'am {''}
            <Typewriter className="text-white"
                words={['devloper', 'designer', 'engineer']}
                loop={true}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1000}
            />
            </h1>
         </div>
         <div>
          <h1 className="text-4xl font-extrabold uppercase text-green-700 drop-shadow-[4px_4px_0_#4c1d95] p-3"> Ashutosh Rout </h1>
           <p className="text-white whitespace-pre-line">Passionate about solving complex problems through code,<br/>
             I am equally dedicated to continuous learning and building innovative solutions.<br/>
              With a strong drive to create, <br/>I enjoy turning ideas into reality and pushing my skills further with every project.
            </p>
         </div>

         <div className="p-12 flex gap-7 relative right-7">
           <button className="text-white font-bold border border-2 h-10 w-35 rounded-2xl bg-fuchsia-600 hover:scale-103">View my works</button>
           <button className="text-white font-bold border-2 h-10 w-35 rounded-2xl hover:scale-103">Get In Touch</button>
         </div>

         <div>
          <ul className="list-none flex flex-row gap-8 ">
           <li className="border border-white rounded-full w-10 h-10 flex items-center justify-center bg-gray-700 hover:scale-101 "><a href=""><FaGithub className="text-white text-2xl font-bold"/></a></li>
           <li className="border border-white rounded-full w-10 h-10 flex items-center justify-center bg-gray-700 hover:scale-101 "><a href=""><FaLinkedin className="text-white text-2xl font-bold"/></a></li>
           <li className="border border-white rounded-full w-10 h-10 flex items-center justify-center bg-gray-700 hover:scale-101 "><a href=""><CgMail className="text-white text-2xl font-bold"/></a></li>
           </ul>
         </div>

         <div>
            <div className="flex justify-end relative">
              <img 
                src={userImage} 
                alt="user" 
                className="w-40 h-40 md:w-64 md:h-64 lg:w-96 lg:h-96 object-cover absolute bottom-0 right-20  border-15 border-gray-900 rounded-3xl hover:shadow-pink-500/70 hover:shadow-2xl hover:scale-101"
              />
            </div>
         </div>
      </div>
  );
}
export default Home;