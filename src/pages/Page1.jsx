/*import React, { useRef, useState } from 'react';
import Page1Bottom from '../components/Page1Bottom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import TiltedText from '../components/TiltedText';


const Page1 = () => {

    const tiltRef = useRef(null);

    let [xVal, setXVal] = useState(0);
    let [yVal, setYVal] = useState(0);

    const MouseMoving = (e) => {
       setXVal((e.clientX - tiltRef.current.getBoundingClientRect().x - tiltRef.current.getBoundingClientRect().width / 2) / 70);
       setYVal(-(e.clientY - tiltRef.current.getBoundingClientRect().y - tiltRef.current.getBoundingClientRect().height / 2) / 20);

        tiltRef.current.style.transform = `rotateX(${yVal}deg) rotateY(${xVal}deg)`;

    }

   useGSAP(function () {
        gsap.to(tiltRef.current, {
            transform: `rotateX(${yVal}deg) rotateY(${xVal}deg)`,
            duration: 4,
            ease: "power4.out"
        })
    }, [xVal, yVal])


    return (
        <div id='page1' onMouseMove={(e) => { MouseMoving(e) }} className='h-screen  relative p-7 bg-white '>
            <div id='page-in' className='h-full w-full  relative bg-linear-to-r from-gray-400 to-black rounded-4xl'>
                <img className=' h-32 ml-13 py-8' src="https://static.wixstatic.com/media/f1c650_e7181873180d410ba6848efd4e8cc5ef~mv2.png/v1/fill/w_56,h_45,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/LOGO%20WHITE_edited.png" alt="" />
                <TiltedText  abc ={tiltRef}/>
                <Page1Bottom />
            </div>
        </div>
    );
};

export default Page1;*/

import React, { useRef, useState } from 'react';
import Page1Bottom from '../components/Page1Bottom';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import TiltedText from '../components/TiltedText';

const Page1 = () => {
    const tiltRef = useRef(null);

    // No need to store these in state if only GSAP uses them,
    // but we can keep them to trigger the useGSAP hook.
    const [xVal, setXVal] = useState(0);
    const [yVal, setYVal] = useState(0);

    // We can animate directly in the mouse move event for better performance
    // or continue using the useGSAP hook as you are. Let's fix the hook approach.

    const mouseMoving = (e) => {
        const rect = tiltRef.current.getBoundingClientRect();
        // Calculate the new values
        const newXVal = (e.clientX - rect.x - rect.width / 2) / 70;
        const newYVal = -(e.clientY - rect.y - rect.height / 2) / 20;

        setXVal(newXVal);
        setYVal(newYVal);

        // ❌ REMOVE THE CONFLICTING LINE
        // tiltRef.current.style.transform = `rotateX(${yVal}deg) rotateY(${xVal}deg)`;
    };

    useGSAP(() => {
        // Ensure the ref is connected before trying to animate
        if (!tiltRef.current) return;

        gsap.to(tiltRef.current, {
            rotateX: yVal, // GSAP can animate individual transform properties
            rotateY: xVal,
            duration: 0.8, // 4 seconds is too long for a responsive mouse effect
            ease: "power3.out", // A slightly different ease can feel better
            overwrite: 'auto' // Important: stops the previous animation smoothly
        });
    }, [xVal, yVal]); // Dependencies are correct

    return (
        <div id='page1' onMouseMove={mouseMoving} className='h-screen relative p-7 bg-white'>
            <div id='page-in' className='h-full w-full relative bg-linear-to-r from-gray-400 to-black rounded-4xl'>
                <img className='h-32 ml-13 py-8' src="https://static.wixstatic.com/media/f1c650_e7181873180d410ba6848efd4e8cc5ef~mv2.png/v1/fill/w_56,h_45,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/LOGO%20WHITE_edited.png" alt="" />
                {/* Ensure TiltedText correctly uses the ref: <div ref={props.abc}>...</div> */}
                <TiltedText abc={tiltRef} />
                <Page1Bottom />
            </div>
        </div>
    );
};

export default Page1;