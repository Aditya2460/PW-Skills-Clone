
import { useState } from 'react';
import './assets/Output.css'
import Hamburg from './Components/Hamburg';

function App() {
  const [classes, setClasses]= useState("");

  const Onclicked=()=>{
    console.log("entered in menthod");
    
      setClasses("hidden");
  }
 

  return (
    <>
      {/* Navigation starts here */}
      <div className='w-full h-100% bg-indigo-950'>
        <nav>
          <div className='w-full h-10 bg-transparent mb-5 pl-3 pt-5 flex items-center justify-between lg:pr-10'>
            <div className='text-white px-1 font-bold text-2xl cursor-pointer'>
              <p>PW Skills</p>

            </div>
            <div>
            <ul className=' hidden md:flex'>
              <li className={`text-white font-xl pl-2 cursor-pointer hover:text-gray-400 ${classes}`}>Home</li>
              <li className='text-white font-xl pl-2 cursor-pointer hover:text-gray-400'>Contact Us</li>
              <li className='text-white font-xl pl-2 cursor-pointer hover:text-gray-400'>About US</li>
            </ul>
            </div>
            <button className='text-white hidden md:block text-sm p-1 rounded-2xl border-1   border-white hover:bg-indigo-500 hover:rounded-sm cursor-pointer'>Login/SignUp</button>
            <div className='text-white mx-1 md:hidden' onClick={Onclicked}>
              <p className='cursor-pointer'> &#9776;</p>
              
             <Hamburg classes={classes} onclicked={Onclicked}></Hamburg>
             </div>
            
      
            

          </div>
        </nav>
    {/* Navigation ends here */}
    {/* Hamburg starts here  */}
   
    {/* Hamburg Ends here  */}

    {/* Image section  */}
    <div className='w-full p-2 cursor-pointer'>
      <img className='w-full h-95 hidden md:block rounded-2xl' src="https://i.pinimg.com/736x/7d/be/d9/7dbed90655c6d7de0f4d01eb01b9cbe1.jpg" alt=" landscape view " />
      <img className='w-full h-95 md:hidden rounded-2xl'  src="https://i.pinimg.com/1200x/18/2f/3c/182f3c85f4a0ecc523af2c5cbd588695.jpg" alt=" landscape in mobile" />
    </div>
    
    {/* Image  section ends here  */}
    {/* header starts here  */}
    <div className='w-full h-fit flex flex-col items-stretch items-center '>

    <div className='w-full h-auto m-3 flex flex-col items-center  cursor-pointer'>
      <p className='text-indigo-500 m-3 md:text-3xl '>“Laugh as much as you breathe and love as long as you live.”</p>
      <div className='border-2 w-44 rounded-2xl my-1 border-amber-400 md:mb-5'></div>
    </div>
    <div className='w-full flex h-auto flex-wrap items-stretch justify-evenly mt-5  cursor-pointer'>
    <div className='flex flex-col items-center'>
      <img className='w-19 h-19' src="https://www.svgrepo.com/show/395907/books.svg" alt="" />
      <p className='text-white text-2xl font-bold'>600+</p>
      <p className='text-gray-500 font-bold '>current courses</p>
    </div>
    <div className='flex flex-col items-center'>
      <img className='w-19 h-19' src="https://images.icon-icons.com/1861/PNG/512/student3_118124.png" alt="" />
      <p className='text-white text-2xl font-bold'>700,000+</p>
      <p className='text-gray-500 font-bold '>Students Enrolled</p>
    </div>
    <div className='flex flex-col items-center'>
      <img className='w-19 h-19' src="https://www.svgrepo.com/show/503854/radio-station.svg" alt="" />
      <p className='text-white text-2xl font-bold'>10,000+</p>
      <p className='text-gray-500 font-bold '>Successfully Transition</p>
    </div>
   

    </div>

    </div>
    
    {/* header starts here  */}

    {/*product section starts here  */}

    <div className='w-full min-h-96 flex flex-col items-center box-border  cursor-pointer'>
      <div className='w-full h-auto m-3 flex mt-3 flex-col items-center'>
      <p className='text-indigo-500 m-3 md:text-3xl  cursor-pointer'>Our Product</p>
      <div className='border-2 w-44 rounded-2xl my-1 border-amber-400 md:mb-5'></div>
    </div>
    <div className='w-full min-h-full flex items-stretch box-content flex-wrap justify-evenly mt-4 mb-4 items-center '>
      <div className='w-fit pt-2 rounded flex flex-col items-center border  border-white hover:border-2 shadow-2xl shadow-gray-600'>
        <img className='w-14 h-14 my-2' src="https://www.svgrepo.com/show/262744/curriculum-vitae-portfolio.svg" alt="" />
        <p className='text-white my-2 text-2xl font-bold'>Job Portal</p>
        <p className='text-gray-500'>uses expected tamplet</p>
        <p className='text-gray-500'>for a standout resume</p>
        <p className='text-gray-500'>minus the signup process</p>
      </div>
      <div className='w-fit p-2 rounded flex flex-col items-center border border-white hover:border-2 shadow-2xl shadow-gray-600'>
        <img className='w-14 h-14 my-2' src="https://www.svgrepo.com/show/262744/curriculum-vitae-portfolio.svg" alt="" />
        <p className='text-white my-2 text-2xl font-bold'>Job Portal</p>
        <p className='text-gray-500'>uses expected tamplet</p>
        <p className='text-gray-500'>for a standout resume</p>
        <p className='text-gray-500'>minus the signup process</p>
      </div>
      <div className='w-fit h-fit p-2 rounded flex flex-col items-center border border-white hover:border-2 shadow-2xl shadow-gray-600'>
        <img className='w-14 h-14 my-2' src="https://www.svgrepo.com/show/228337/skill.svg" alt="" />
        <p className='text-white my-2 text-2xl font-bold'>Job Portal</p>
        <p className='text-gray-500'>uses expected tamplet</p>
        <p className='text-gray-500'>for a standout resume</p>
        <p className='text-gray-500'>minus the signup process</p>
      </div>
      <div className='w-fit h-fit p-2 rounded flex flex-col items-center border-1 border-white hover:border-2 shadow-2xl shadow-gray-600'>
        <img className='w-14 h-14 my-2' src="https://www.svgrepo.com/show/270287/gift.svg" alt="" />
        <p className='text-white my-2 text-2xl font-bold'>Job Portal</p>
        <p className='text-gray-500'>uses expected tamplet</p>
        <p className='text-gray-500'>for a standout resume</p>
        <p className='text-gray-500'>minus the signup process</p>
      </div>
      <div className='w-fit h-fit p-2 rounded flex flex-col items-center border border-white hover:border-2 shadow-2xl shadow-gray-600'>
        <img className='w-14 h-14 my-2' src="https://www.svgrepo.com/show/270269/badge-medal.svg" alt="" />
        <p className='text-white my-2 text-2xl font-bold'>Job Portal</p>
        <p className='text-gray-500'>uses expected tamplet</p>
        <p className='text-gray-500'>for a standout resume</p>
        <p className='text-gray-500'>minus the signup process</p>
      </div>
    </div>
    </div>

    {/*product section starts here  */}
    {/* footer starts here  */}

    <div className='w-full h-auto bg-gray-800 pt-2 pl-4 pr-4 pb-19 flex flex-wrap justify-between items-start'>
      <div className=' flex flex-col items-center box-border '>
        <h2 className='text-white font-bold text-2xl'>PW Skills</h2>
        <div className='border-2 w-19 rounded-2xl mb-4 border-amber-400'></div>
        <p className='text-gray-500 hover:underline hover:decoration-amber-400 cursor-pointer'>email: pwskills@gmail.com</p>
        <img src="" alt="" />
      </div>
      <div>
         <div className='w-full h-fit flex flex-wrap justify-evenly items-center '>
         <div className=' flex flex-col items-center justify-center cursor-pointer'>
        <h2 className='text-white font-bold text-2xl hover:font-bold '>PW Skills</h2>
        <div className='border-2 w-19 rounded-2xl mb-4 border-amber-400'></div>
         <p className='text-gray-500 hover:font-bold '>About US</p>
        <p className='text-gray-500 hover:font-bold '>FAQs</p>
        <p className='text-gray-500 hover:font-bold '>Peivacy Policy</p>

      </div>
    </div>
      </div>
      <div>
         <div className='w-full h-fit flex flex-wrap justify-evenly items-center'>
         <div className=' flex flex-col items-center justify-center cursor-pointer'>
        <h2 className='text-white font-bold text-2xl'>PW Skills</h2>
        <div className='border-2 w-19 rounded-2xl mb-4 border-amber-400'></div>
        <p className='text-gray-500 hover:font-bold '>PW Skills lab</p>
        <p className='text-gray-500 hover:font-bold '>  Job Portal</p>
        <p className='text-gray-500 hover:font-bold '> Experience Portal</p>
        <p className='text-gray-500 hover:font-bold '> Become an affiliate</p>
        <p className='text-gray-500 hover:font-bold '> Hall of fame</p>
      </div>
    </div>
      </div>
      <div>
         <div className='w-full h-fit flex flex-wrap justify-evenly items-center'>
         <div className=' flex flex-col items-center justify-center cursor-pointer'>
        <h2 className='text-white font-bold text-2xl'>Links</h2>
        <div className='border-2 w-19 rounded-2xl mb-4 border-amber-400'></div>
        <p className='text-gray-500 hover:font-bold '> Discoed Channel</p>
        <p className='text-gray-500 hover:font-bold '> PW Youtube</p>
        <p className='text-gray-500 hover:font-bold '> Careers</p>
      </div>
    </div>
      </div>
  
    </div>
{/* footer ends here  */}
      </div>

    </>
  )
}

export default App
