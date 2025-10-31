import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react"; // ✅ add useRef here
import { ScrollTrigger } from "gsap/ScrollTrigger";



const Agency = () => {
const imageDivRef = useRef(null);
const imageRef = useRef(null);
gsap.registerPlugin(ScrollTrigger);
const imageArray = [
  "https://images.unsplash.com/photo-1564485377539-4af72d1f6a2f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
  "https://plus.unsplash.com/premium_photo-1673757121102-0ca51260861f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
  "https://images.unsplash.com/photo-1562572159-4efc207f5aff?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870",
  "https://images.unsplash.com/photo-1628997107842-68fe1fe9c00d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=627",
  "https://images.unsplash.com/photo-1642618277064-73c0bd608111?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDJ8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=800",
  "https://images.unsplash.com/photo-1680185852391-1acc3e6537e7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDF8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=800",
  "https://images.unsplash.com/photo-1636282851207-7fbd275bff15?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDExfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=800",
  "https://images.unsplash.com/photo-1726741697303-a93d16351451?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
  "https://k72.ca/uploads/teamMembers/Michele_480X640-480x640.jpg",
  "https://k72.ca/uploads/teamMembers/MEL_480X640-480x640.jpg",
  "https://k72.ca/uploads/teamMembers/CAMILLE_480X640_2-480x640.jpg",
  "https://k72.ca/uploads/teamMembers/MAXIME_480X640_2-480x640.jpg",
  "https://k72.ca/uploads/teamMembers/MEGGIE_480X640_2-480x640.jpg",
  "https://k72.ca/uploads/teamMembers/joel_480X640_3-480x640.jpg",
];



useGSAP(function () {

  gsap.to(imageDivRef.current, {
    scrollTrigger: {
      trigger: imageDivRef.current,
      // markers: true,
      start: 'top 28%',
      end: 'top -70%',
      pin: true,
      pinSpacing: true,
      pinReparent: true,
      pinType: 'transform',
      scrub: 1, // smooth scrubbing with 1s easing
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (elem) => {
        let imageIndex;
        if (elem.progress < 1) {
          imageIndex = Math.floor(elem.progress * imageArray.length)
        } else {
          imageIndex = imageArray.length - 1
        }
        imageRef.current.src = imageArray[imageIndex]
      }
    }
  })
})


// useGSAP(() => {
//   gsap.to(imageDivRef.current, {
//     scrollTrigger: {
//       trigger: imageDivRef.current,
//       // markers: true,
//       start: "top 28%",
//       pin: true,
//       end: "top -70%",
//       onUpdate: (elem) => {
//         let imageIndex;
//         if (elem.progress < 1) {
//           imageIndex = Math.floor(elem.progress * imageArray.length);
//         } else {
//           imageIndex = imageArray.length - 1;
//         }
//         imageRef.current.src = imageArray[imageIndex];
//       },
//     },
//   });
// });

  return (
    <div>
      <div className="section1 relative py-1">
        {/* Image Section */}
        <div ref={imageDivRef}
        className="absolute h-[20vw] w-[15vw] top-60 left-[30vw]">
          <img ref={imageRef}
            className="h-full w-full object-cover rounded-4xl  "
            src="https://plus.unsplash.com/premium_photo-1682095757120-c9abb908ed60?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
            alt="Agency visual"
          />
        </div>

        {/* Front Section */}
        <div className=" relative  font-[font2] mt-[55vh] text-center">
          <h1 className="text-[20vw] uppercase leading-[17vw]">
            sonixa7e <br /> douzo
          </h1>

          <div className='lg:pl-[40%] lg:mt-20 mt-4 p-3'>
            <p className='lg:text-5xl text-xl leading-tight'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; Notre curiosité nourrit notre créativité. On reste humbles et on dit non aux gros egos, même le vôtre. Une marque est vivante. Elle a des valeurs, une personnalité, une histoire. Si on oublie ça, on peut faire de bons chiffres à court terme, mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la perspective, pour bâtir des marques influentes.</p>
          </div>
        </div>
      </div>
      <div className="section2 h-screen"></div>
    </div>
  )
}

export default Agency
