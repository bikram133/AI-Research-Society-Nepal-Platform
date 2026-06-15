import logo from '../assets/logo.png'

const Nav = () => {
  return (
    <header className=''>
      <div className="mx-auto flex w-screen items-center justify-between px-6 ">
        <div className="flex items-center ">
        
          <img className="h-15 w-15 rounded-full object-cover " src={logo} alt="Club logo" />
          <p className="text-2xl font-bold uppercase tracking-[0.25em] text-black  ">ARSN</p>
          
        </div>
        <nav className="hidden items-center gap-6  text-black font-semibold font-stretch-ultra-expanded sm:flex gap-15">
          <a className="transition hover:text-amber-300" href="#about">
            About
          </a>
          <a className="transition  hover:text-amber-300" href="#events">
            Events
          </a>
          <a className="transition  hover:text-amber-300" href="#events">
            Members
          </a>
          <a className="transition  hover:text-amber-300" href="#events">
            Research
          </a>
          <a className="transition  hover:text-amber-300" href="#events">
            About
          </a>
        
        </nav>
        <div>
             <a className="rounded-xl bg-[#4d4df7] px-4 py-2 font-medium text-white transition hover:scale-1.1" href="#join">
            Join Us
          </a>
        </div>

      </div>
      <hr className="border-gray-300" />
    </header>
  )
}

export default Nav