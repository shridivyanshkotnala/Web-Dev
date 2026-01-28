import React from 'react';


function App() {
  

  return (
    <>
    <nav className = "p-3 flex bg-gray-100 justify-between items-center">
      <a href="#" className="flex gap-2 items-center flex-1">
      <img src="./src/assets/logo.png" alt="shiv"
      className='object-cover max-w-12 max-h-12' />
      <span className='font-[sans-serif] text-lg font-medium'>ToDesktop</span>
      </a>
      <div id="nav-menu" className='hidden md:flex gap-12'>
        <a href="#" className='font-medium hover:text-blue-600'>Pricing</a>
        <a href="#" className='font-medium hover:text-blue-600'>Docs</a>
        <a href="#" className='font-medium hover:text-blue-600'>Changelog</a>
        <a href="#" className='font-medium hover:text-blue-600'>Blogs</a>
        <a href="#" className='font-medium hover:text-blue-600'>Login</a>
      </div>
      <div className='hidden lg:flex flex-1 justify-end'>
        <button className='flex gap-2 items-center border border-gray-400 px-6 py-2 rounded-lg hover:border-gray-600'>
        <img src="./src/assets/electron.svg" alt="" />
        <span>Electron Developer</span>
        <i class="fa-solid fa-arrow-right"></i>
      </button>
      </div>
      <button className="p-2 md:hidden">
        <i className="fa-solid fa-bars"></i>
      </button>
      {/* hidden */}
      <div className='hidden fixed  z-10 md:hidden bg-white inset-0 p-3'>
        <div className='flex justify-between'>
          <a href="#" className="flex gap-2 items-center">
            <img src="./src/assets/logo.png" alt="shiv"
              className='object-cover max-w-12 max-h-12' />
            <span className='font-[sans-serif] text-lg font-medium'>ToDesktop</span>
          </a>
          <button className="p-2 md:hidden">
             <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className='mt-6'>
          <a href="#" className='font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg' >Pricing</a>
          <a href="#" className='font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg' >Docs</a>
          <a href="#" className='font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg' >Changelogs</a>
          <a href="#" className='font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg' >Blogs</a>
          <a href="#" className='font-medium m-3 p-3 hover:bg-gray-50 block rounded-lg' >Login</a>
          
        </div>
        
      </div>
    </nav>

    {/* MAIN */}
    <main>
      {/* hero section */}
      <div className = "min-h-screen bg-gradient-to-b from-purple-50 via-orange-50 to-transparent ">
        <div id="hero-container" className='max-w-4xl mx-auto px-6 pt-6 pb-32 flex flex-col sm:items-center sm:text-center sm:pt-12'>
          <div id="version-text" className='flex my-6 gap-2 items-center bg-yellow-50 border border-yellow-400 px-3 py-1 rounded-lg w-fit shadow-md hover:shadow-lg hover:-translate-y-1 transition duration-200 group'>
            <div className ="w-2 h-2 bg-yellow-400 rounded-full border border-yellow-600"></div>
            <p className='font-medium text-yellow-600'>v0.21.1:<span className='text-yellow-800'> Find-in-page bug fixes</span></p>
            <i class="fa-solid fa-arrow-right text-yellow-600 group-hover:translate-x-1 transition duration-400"></i>
            </div>
          <div id="hero-features-hidden" className='hidden sm:flex gap-8 my-6'>
            <div className='flex gap-2 items-center justify-center text-gray-500'>
              <i class="fa-regular fa-file-code text-sm"></i>
              <p>Code Optional</p>
            </div>
            <div className='flex gap-2 items-center justify-center text-gray-500'>
              <i class="fa-regular fa-file-code text-sm"></i>
              <p>Code Optional</p>
            </div>
            <div className='flex gap-2 items-center justify-center text-gray-500'>
              <i class="fa-regular fa-file-code text-sm"></i>
              <p>Code Optional</p>
            </div>

          </div>

          <h1 className='font-[sans-serif] text-4xl font-semibold mt-4 leading-snug sm:text-6xl sm:leading-16'>Web app to desktop app in minutes</h1>
          <p className='text-xl mt-8 sm:text-2xl'>Take your web app codebase and transform it into a cross platform desktop app with native functionality.</p>
          <div id="buttons-container" className='mt-12 flex flex-col sm:flex-row gap-4'>
            <button className='px-8 py-3 font-semibold rounded-lg text-white bg-blue-800 shadow-sm hover:opacity-90'>Download Now</button>
            <button className='px-8 py-3 font-semibold rounded-lg bg-white border border-gray-400 hover:border-gray-800'>Read Docs </button>
          </div>
        </div>
        <div id="companies-container" className='flex flex-col gap-8'>

          <div id="company-title" className='flex justify-center gap-2'>
            <img src="./src/assets/curve.svg" alt="" className='translate-y-2' />
            <span className='font-medium'>APPS POWERED BY TODESKTOP</span>
            <img src="./src/assets/curve.svg" alt="" className='-scale-x-100 translate-y-2'/>

          </div>

          <div id="company-slider" className ="flex flex-col gap-4">
            <div id="line1" className='flex gap-4 w-screen -translate-x-48'>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              
            </div>
            <div id="line1" className='flex gap-4 w-screen'>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              
            </div>
            <div id="line1" className='flex gap-4 w-screen'>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              <div className='flex flex-col min-w-24 min-h-24 items-center justify-center border border-gray-300 bg-white rounded-xl'>
                <img className="w-12 h-12 md:w-12 md:h-16 "src="./src/assets/perp.png" alt="" />
                <span className='font-semibold text-[12px] md:text-[16px]'>Perplexity</span>
              </div>
              
            </div>
          
          </div>
        </div>

      </div>
      <div className='h-200'></div>
    </main>
    </>
  )
}

export default App
