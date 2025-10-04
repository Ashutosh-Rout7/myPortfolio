import React, { useEffect, useState } from "react";
import Spinner from "./Spinner";
import axios from 'axios';
import { PiPersonSimpleSkiLight } from "react-icons/pi";

function Skill()
{
  const [skill,setSkill] = useState([]);

      useEffect(()=>{
             axios.get("http://localhost:8080/get-skill")
             .then(res => setSkill(res.data))
             .catch(err => console.error(err))
      },[]);
      //console.log(skill);
    return(
      <div className="h-screen bg-cover bg-center bg-[url('/src/assets/img1.jpg')]">
        <div className="flex justify-center items-center">
           <h1 className="text-3xl font-bold text-blue-600 ">
              <PiPersonSimpleSkiLight className="relative top-8 right-12 font-bold text-4xl"/>
            My Skills
            </h1>
        </div>
        
        <div className="p-18 flex flex-col justify-center items-center overflow-auto">
        {
        skill && skill.length > 0 ? (
          skill.map((oneskill) => (
            <div key={oneskill.id} className="flex gap-5   [&>p]:transition [&>p]:duration-300 [&>p]:cursor-pointer [&>p:hover]:text-red-500 [&>p:hover]:scale-110">
              <p className="text-white font-bold text-3xl">{oneskill.name}</p>
              <p className="text-white">({oneskill.proficiency})%</p>
            </div>
          ))
        ) : (
          <Spinner />
        )
      }

       </div>
      </div>
  );
}
export default Skill;