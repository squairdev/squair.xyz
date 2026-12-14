'use client'
import BlurText from "./comp/BlurText";
import FadeContent from "./comp/FadeContent";
import AnimatedContent from "./comp/AnimatedContent";
import { useEffect, useState } from 'react';
import GradientWaves from './comp/GradientWaves';

export default function Home() {
  const [z, sz] = useState(0.7);
  useEffect(()=>{
    if (window.innerWidth <= 768){
      sz(0.5)
    }
  },[])
  return (
    <section className="font relative h-screen bg-black">
      <div className='flex flex-col justify-center items-center h-full w-full'>
        <div className='flex flex-col justify-center items-center flake bg-slate-500 p-10 rounded-full text-center w-100 h-100 gap-5'>
          <p className='font-bold text-5xl'>404</p>
          <p>Either this page got removed, or it never existed...</p>
          <a href='/' className='p-3 rounded-full bg-slate-600'>Home</a>
        </div>
      </div>
    </section>


  );
  
}