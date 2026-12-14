'use client'
export default function Home(){
  return(
    <div className='flex flex-col justify-center items-center h-[100vh] w-[100vw] bg-black'>
      <script src='/oneko.js' defer></script>
      <div className='flex flex-col justify-center items-center text-center w-90 h-90 bg-slate-500 rounded-full jump z-10 sm:scale-150'>
        <p className='text-3xl font-bold'>Who am I?</p>
        <p>I'm a solo dev based in Canada, working on building websites with NextJS + React and working on some apps with Swift.</p>
        <a className='absolute -top-25 -left-15 w-50 h-50 bg-slate-600 rounded-full flex flex-col justify-center items-center transition-all bob1' href='/'>
            <p>Projects</p>
        </a>
        <a className='absolute -bottom-20 -right-10 w-45 h-45 bg-slate-600 rounded-full flex flex-col justify-center items-center transition-all bob4' href='/contact'>
            <p>Contact</p>
        </a>
      </div>
    </div>
  )
}