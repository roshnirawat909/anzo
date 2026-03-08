import React from "react";

const TiltedText = (props) => {
    return (
        <div id='tiltDiv' ref={props.abc} className=' font-bold text-6xl text-white  mt-12 pl-10'>
            <h1  >I  AM    <span className='text-black'>FULL STACK</span> </h1>
            <h1 className='text-8xl'> DEVELOPER</h1>
            <h1>TO HIRE</h1>
        </div>
    );
};

export default TiltedText;

