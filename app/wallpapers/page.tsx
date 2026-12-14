'use client'
import { useEffect } from 'react';

interface walls {
  name: string;
  path: string;
  preview: string;
}

interface res {
  wallpapers: walls[];
}

async function fetchWalls(): Promise<void> {
  try {
    const response = await fetch('wallpapers.json');
    const json: res = await response.json();
    const wallpapers = json.wallpapers;
    const container = document.getElementById('wc');
    let count = 0.5;
    wallpapers.forEach(wallpaper => {
      const div = document.createElement('div');
      div.style = `--t:${count}s`
      div.className = `animate-[ins_var(--t)_ease-in_forwards] max-w-[90vw] flex flex-col items-center relative flex flex-col transition-all hover:[&>p]:text-white duration-300 no-underline text-white text-center hover:scale-102`;
      count+=0.3
      div.innerHTML = `
        <img class='rounded-[47px]' src="${wallpaper.preview}" alt="${wallpaper.name}" />
        
        <a aria-label='${wallpaper.name} Wallpaper by Squair' href="${wallpaper.path}" class='absolute bottom-5 duration-300 bg-slate-500 p-3 text-xl rounded-full w-[90%] shadow-[0px_0px_37px_7px_#1c1c1c] hover:scale-105 active:scale-95' download>
          <div class='flex justify-between items-center'>
            <p class='text-[17px] pl-1'>${wallpaper.name}</p>
            <img src='/arrow.down.circle.png' class='w-[25.5px]'/>
          </div>
        </a>
      `;
      
      container?.appendChild(div);
    });
    
  } catch (error) {
    console.error('Error fetching wallpapers:', error);
  }
}

export default function Home() {
  useEffect(() => {
    fetchWalls();
  }, []);
  return (
    <section className="font relative h-screen overflow-y-scroll">
      <script src='/oneko.js' defer></script>
      <div className="fixed inset-0 z-0 pointer-events-none bg-black w-full h-full">
      </div>
      <section className='animate-[ins_0.5s_ease-in_forwards] z-0 w-full min-h-screen flex flex-col items-center justify-center pt-20 *:z-10'>
        <p className="font-bold justify-center text-4xl mb-5">My Wallpapers</p>
        <div className="justify-center text-xl mb-10 text-center">
          <p>These wallpapers use the <a aria-label='CC-BY-ND-NC License' href='/wallpapers/LICENSE.txt' target='_blank' className='text-sky-300'>CC BY-NC-ND 4.0 </a>license.</p>
          <div className='mt-2 flex justify-center items-center'>Like my work?<a href='https://ko-fi.com/J3J01FUEGH' target='_blank'><img height='36' className='ml-2 mt-1 border-0 h-[36px] shadow-[0px_0px_40px_3.5px_#71a2f1] rounded-xl' src='https://storage.ko-fi.com/cdn/kofi5.png?v=6' alt='Buy Me a Coffee at ko-fi.com' /></a>!</div>
        </div>
        <div id='wc' className='pb-24 z-100 grid grid-cols-1 gap-20 sm:grid-cols-2 lg:grid-cols-3 self-center'>
        </div>
      </section>
    </section>


  );
  
}

// ffmpeg command for video to gif:
// ffmpeg -i {video} -vf "fps=15,scale=320:-1:flags=lanczos" -c:v gif {gif}
// :3