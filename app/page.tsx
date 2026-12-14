export default function Home(){
  return(
    <div className='flex flex-col justify-center items-center h-[100vh] w-[100vw] bg-black'>
      <script src='/oneko.js' defer></script>
      <div className='absolute flex flex-col items-center justify-center gap-6 sm:flex-row sm:-mx-10 scale-75 sm:scale-100'>
        <a className='flake z-10 w-65' href='https://github.com/squairdev/Flake' target='_blank'>
          <img src="Flake.png" style={{transform:`rotate(${Math.floor(Math.random()*29)-14}deg)`}}>
          </img>
        </a>
        <div className='flex items-center justify-center gap-6 sm:-mx-10'>
          <a className='mica z-5 w-65 sm:-mr-10' href='wallpapers'>
            <img src="Mica.png" style={{transform:`rotate(${Math.floor(Math.random()*29)-14}deg)`}}/>
          </a>
          <a className='kc w-65' href='https://kittycat.boo' target='_blank'>
            <img src="Kittycat.png" style={{transform:`rotate(${Math.floor(Math.random()*29)-14}deg)`}}/>
          </a>
        </div>
      </div>
      <div className='absolute bottom-10 flex flex-col justify-center text-slate-500'>
        <p className='[&>a]:mx-5'>
          <a href='https://github.com/squairdev/squair.xyz'>GitHub</a> | <a href='about'>About</a> | <a href='contact'>Contact</a>
        </p>
      </div>
    </div>
  )
}