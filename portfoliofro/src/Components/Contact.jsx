import React, { useEffect, useState } from "react";
import axios from 'axios';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { FaUserGraduate } from "react-icons/fa";
import { FaPhoneSquareAlt } from "react-icons/fa";
import { AiTwotoneMail } from "react-icons/ai";
import { SiMessenger } from "react-icons/si";

function Contact()
{
   const[contact,setContact] = useState([]);
   const[email,setEmail] = useState({emailmsg:""});

    useEffect(()=> {
         axios.get("http://localhost:8080/get-contact")
         .then(res => setContact(res.data))
         .catch(err => console.error(err))
    },[])

    const handlechange =(event) => {
        setEmail({...email,[event.target.name]:event.target.value});


    };

    const clickbtn =(event) => {
       event.preventDefault();
       axios.post("http://localhost:8080/send-email",email)
       .then(res =>{ 
           toast.success("message send successfully")
            setEmail({ emailmsg: "" });    //clear text field
          })
       .catch(err =>{
          console.error(err)
          toast.error("failed to send message")
       });    
    };
    
   // console.log(email)
   
    return(
       <div className="h-screen bg-cover bg-center bg-[url('/src/assets/imgg1.jpg')]">
                <p className="text-white text-center relative top-6">Have a Project in mind or want to collaborate?Let's talk!</p>
              <div>
                  <h2 className="text-white text-4xl font-bold relative top-15 left-7">Let's Build Something Amazing <br/> Together</h2>
                  <p className="text-white relative top-26 left-5">I'am always open to discussing new projects.creative ideas or opportunities to be part  <br/> of your vision.Feel free to reach out using any of the methods below.</p>
              </div>
              <div className="h-100 w-80 ">
                  <div>
                   {
                    contact.map((cont)=>(
                      <div key={cont.id} className="flex flex-col justify-center items-center gap-5 relative top-36 left-10">
                        <p className="text-white h-14 w-80 bg-gradient-to-r from-purple-700 via-pink-700 to-blue-600 text-2xl font-bold text-center rounded-4xl hover:scale-103"><FaUserGraduate />{cont.name}</p>
                        <p className="text-white h-14 w-80 bg-gradient-to-r from-purple-700 via-pink-700 to-blue-600 text-2xl font-bold text-center rounded-4xl hover:scale-103"><AiTwotoneMail />{cont.email}</p>
                        <p className="text-white h-14 w-80 bg-gradient-to-r from-purple-700 via-pink-700 to-blue-600 text-2xl font-bold text-center rounded-4xl hover:scale-103"><FaPhoneSquareAlt />{cont.phoneno}</p>
                        <p className="text-white h-17 w-80 bg-gradient-to-r from-purple-700 via-pink-700 to-blue-600 font-bold text-center rounded-4xl hover:scale-103"><SiMessenger />{cont.message}</p>
                      </div>
                    ))
                   }
                </div>
              </div>


          <div className="flex flex-col relative left-190 bottom-100 bg-gray-900 h-105 w-100 rounded-3xl shadow-lg shadow-blue-500/50">
            <h1 className="text-cyan-600 text-center text-3xl font-bold">My Email</h1>
             <form onChange={handlechange}>
               <label htmlFor="emailmsg" className="text-white absolute top-30">Your Message</label>
                <input
                   type="text"
                   name="emailmsg"
                   id="emailmsg"
                   required
                   value={email.emailmsg}
                   onChange={(e) => setEmail({ emailmsg: e.target.value })}
                   className= "absolute top-38 w-full h-20 rounded-3xl border-blue-700 border-4 text-white"
                   />
                  <button onClick={clickbtn} className="text-white absolute top-70 left-8 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-700 h-12 w-33 hover:scale-103 font-bold bg bg-black bg-2">Send Message</button> 
             </form>
          </div>

      </div>
  );
}
export default Contact;