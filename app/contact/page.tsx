'use client'
export default function Home(){
  const e =()=>{
    // yes... yes its encoded. im tired of spam
    window.location.href = Buffer.from('bWFpbHRvOm1lQHNxdWFpci54eXo=', 'base64').toString('utf8');
  };
  return(
    <div className='flex flex-col justify-center items-center h-[100vh] w-[100vw] bg-black'>
      <script src='/oneko.js' defer></script>
      <div className='flex flex-col justify-center items-center text-center w-70 h-70 bg-slate-500 rounded-full jump z-10 sm:scale-150'>
        <p className='text-3xl font-bold'>Contact me</p>
        <a className='absolute -top-25 -left-25 w-50 h-50 bg-slate-600 rounded-full flex flex-col justify-center items-center transition-all bob4' href='https://github.com/squairdev' target='_blank'>
            <img src='https://upload.wikimedia.org/wikipedia/commons/c/c2/GitHub_Invertocat_Logo.svg' className='ins brightness-0 invert w-[50%]'/>
        </a>
        <a className='absolute bottom-38 -right-17 w-45 h-45 bg-slate-600 rounded-full flex flex-col justify-center items-center transition-all bob3' href='https://x.com/squairdev' target='_blank'>
            <img src='https://upload.wikimedia.org/wikipedia/commons/6/6f/Logo_of_Twitter.svg' className='ins brightness-0 invert translate-y-1 w-[40%]'/>
        </a>
        <a onClick={e} className='cursor-pointer absolute -bottom-15 -left-10 w-40 h-40 bg-slate-600 rounded-full flex flex-col justify-center items-center transition-all bob2'>
            <img src='/envelope.fill.png' className='ins translate-y-1 w-[40%]'/>
        </a>
        <a href='/' className='cursor-pointer absolute -bottom-10 -right-5 w-30 h-30 bg-slate-600 rounded-full flex flex-col justify-center items-center transition-all bob1'>
            <p>Home</p>
        </a>
      </div>
    </div>
  )
}