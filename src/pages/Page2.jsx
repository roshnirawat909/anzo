
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger'; // Import ScrollTrigger
import React, { useRef } from 'react';
import 'remixicon/fonts/remixicon.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faHtml5 } from '@fortawesome/free-brands-svg-icons';



const Page2 = () => {
    const container = useRef();

    // An array to hold the data for our headings, making the JSX cleaner
    const headings = [
        { text: "IMPACTFUL", tracking: "tracking-[-0.05em]" },
        { text: "DESIGN", tracking: "tracking-[-0.01em]" },
        { text: "IS THE", tracking: "tracking-[-0.04em]" },
        { text: "DESIGN", tracking: "tracking-[-0.01em]" },
        { text: "THAT", tracking: "tracking-[-0.01em]" },
        { text: "WORKS", tracking: "tracking-[-0.01em]" },
    ];

    /* useGSAP(() => {
         // Make sure the plugin is registered
         gsap.registerPlugin(ScrollTrigger);
 
         gsap.from(".rotateText h1", {
         
     // Animation properties
     
      transform : "rotateX(-80deg)",
      opacity: 0,
      duration: 1,
      stagger: 1 ,
      //✨ ScrollTrigger settings ✨
      scrollTrigger: {
          trigger: container.current, // The element that triggers the animation
          start: "top 60%",          //  Starts when the top of the trigger hits 80% of the viewport height
          end: "top -270%",        // bottom 90%Ends when the bottom of the trigger hits 20% of the viewport height
          // markers: true,          // Uncomment for debugging
         scrub: 2,                 // Smooth scrubbing, takes 1 second to "catch up" to the scrollbar
          //toggleActions: "play none none none", // Play the animation once on enter
      }
         });
 
     }, { scope: container });
 
     */

    // ... inside your useGSAP hook
    useGSAP(() => {
        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".rotateText h1", {

            y: 80,

            transform: "rotateX(-80deg)",
            opacity: 0,
            duration: 1,
            stagger: 2,


            scrollTrigger: {
                trigger: container.current,
                start: "top 60%",
                end: "top -270%",
                scrub: 2,
                //markers: true,
            }
        });
    }, { scope: container }); // ✨ Remember to add the scope!

    return (
        <div className="bg-white text-black">
            <div id='page2' className='text-center p-10 md:p-20'>
                <h3 className='text-gray-500 text-2xl md:text-3xl font-sans'>
                    roshnirawat@gmail.com
                </h3>
            </div>

            <div
                ref={container}
                id='Headings'
                className='text-center   text-[15vw] md:text-[20vw] leading-[1em] font-bold uppercase'

            >
                {headings.map((item, index) => (
                    <div key={index} className='rotateText overflow-hidden '>
                        <h1
                            className={item.tracking}
                            style={{ transformOrigin: ' 70%' }}
                        >
                            {item.text}
                        </h1>
                    </div>
                ))}
            </div>
        </div>

    );
};

export default Page2;