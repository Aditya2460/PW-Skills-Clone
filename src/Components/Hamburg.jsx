
import { useState } from 'react';
import '../assets/Output.css'

const Hamburg =({classes})=>{
    const [hidden , sethidden]=useState("");
    console.log("in hamburg", classes);
    
    
    
    return <>
    
    <div className={`h-[50vh] ${(classes==="hidden") ? "block" : "hidden"} bg-yellow-300 l-[-100%] w-1/2 } absolute`}>
        hello world
    </div>

    </>
}

export default Hamburg;