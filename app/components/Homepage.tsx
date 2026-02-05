'use client'

import React, { useState, useEffect } from 'react'
import './styles/Styles.css'
const Homepage = () => {
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="bg-[#FBF6EF] font-sans text-[#243014] selection:bg-[#7E7B46] selection:text-white">
     
      <header className='p-6 sticky top-0 bg-[#FBF6EF] z-50 border-b border-transparent' id='header1'>
        <nav className='flex justify-between items-center max-w-7xl mx-auto'>
          <h1 className='text-2xl md:text-3xl font-medium tracking-tight'>Lilac Template</h1>
       
          <ul className='hidden md:flex gap-10 items-center font-normal'>
               <li className='text-lg cursor-pointer hover:opacity-60 transition-opacity'>Blog</li>
            <li className='text-lg cursor-pointer hover:opacity-60 transition-opacity'>Contact</li>
          </ul>
        <div className="md:hidden flex flex-col gap-1 cursor-pointer" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <div className="w-6 h-[2px] bg-[#243014]"></div>
            <div className="w-6 h-[2px] bg-[#243014]"></div>
                </div>
        </nav>
      </header>

      <main className='pt-8'>
      
       <section className="flex justify-around lg:flex-row items-center px-6 sm:flex flex-col md-flex flex-col"> 
     <div>   <img src="/images/image.png" className="w-[260px] w-[320px]  md:w-[380px] lg:w-[420px] mx-auto " alt="" /> </div>
        <div className="flex flex-col items-center  mt-10 pr-12 lg:mt-0 lg:ml-7"> 
          <h1 id="secondary" className=" text-[32px] sm:text-5xl md:text-6xl lg:text-7xl leading-tight text-[#3F5A3A] mb-6 " >
             Live your life <br /> in full bloom </h1> <p className="text-sm sm:text-lg md:text-xl mb-8 max-w-sm"> Therapy for Adults in Minneapolis, MN. </p>
              <button id="btn2" className=" w-full max-w-[300px] border border-[#243014] py-4 tracking-widest uppercase " > CONNECT WITH ME → </button> 
              </div> </section>

   
             <section id='grid2' className=' grid grid-cols-2 min-h-[320px] '> 
              <section className='bg-[#E5E0DA]'>
               <div className='relative top-1/4 ml-8' >
               <div className="container text-5xl text-[#243014] font-medium mb-8"> Live a fulfilling life. </div>
               <div className='text-[#2F3A1F] text-xl mb-7 '>Life can be challenging—especially when you're trying to balance your<br></br>
                personal and professional life. </div> 
                <div className='text-[#2F3A1F] text-xl mb-60 '>It's easy to feel like you're alone in facing these challenges,<br></br> 
                but I want you to know that I'm here to help.</div> 
                <div className='p-3 text-xl text-center border-t-1' id='top'>Get in touch</div> </div></section>
            
                <section><img src={"images/image2.png"}/></section>
                </section>

        {/* --- SPECIALTIES GRID --- */}
        <div className='text-4xl sm:text-6xl py-16 text-center font-medium'>My Specialties</div>
        <section className='grid grid-cols-1 md:grid-cols-3 gap-6 px-6 max-w-[1400px] mx-auto pb-24'>
          {[
            { title: "Self-Esteem", img: "/images/4.png", desc: "Building a strong sense of self-worth is key to living a fulfilled life. Let's work together to bolster your self-esteem." },
            { title: "Relationships", img: "/images/5.png", desc: "Navigating relationships can be complex. I'm here to guide you through these complexities to help you form healthier connections." },
            { title: "Burnout", img: "/images/34.png", desc: "Feeling overwhelmed by your career is more common than you think. Together, we'll identify strategies to manage and prevent burnout." }
          ].map((item, idx) => (
            <div key={idx} className='bg-[#E5E0DA] p-10 flex flex-col items-start'>
              <h3 className='font-medium text-2xl mb-6'>{item.title}</h3>
              <p className='text-sm leading-relaxed mb-10 opacity-90 min-h-[60px]'>{item.desc}</p>
              <div className="w-full flex justify-center mt-auto">
                <img src={item.img} className='w-64 h-64 rounded-full object-cover' alt={item.title} />
              </div>
            </div>
          ))}
        </section>

        {/* --- LIST SECTION (PURPLE) --- */}
        <section className='grid grid-cols-1 lg:grid-cols-2'>
          <div className='h-[400px] lg:h-auto'>
            <img src="/images/35.png" className="w-full h-full object-cover" alt="Hope" />
          </div>
          <div className='bg-[#C2BFCC] p-10 sm:p-20 lg:p-24 flex flex-col justify-center'>
            <h2 className="text-[30px] sm:text-5xl font-medium mb-10 text-[#223814] leading-tight">
              You don’t have to do this <br className="hidden sm:block" /> <i>all alone.</i>
            </h2>
            <p className='text-xl mb-10 text-[#2E4A1C]'>If you are facing any of these, there’s hope:</p>
            <ul className='space-y-5 mb-12 list-disc pl-6 text-lg sm:text-xl text-[#223814]'>
              <li>Persistent feelings of sadness or hopelessness</li>
              <li>Trouble focusing or making decisions</li>
              <li>Difficulty maintaining relationships</li>
              <li>Feeling constantly exhausted or unmotivated</li>
              <li>A pervasive sense of being overwhelmed</li>
            </ul>
            <p className='text-lg sm:text-xl text-[#2E4A1C] mb-12 italic'>With empathy and guidance, we'll work together to navigate the challenges life throws your way.</p>
            <button className='w-full py-6 border-t border-[#243014] uppercase tracking-[0.2em] font-medium hover:bg-[#243014] hover:text-white transition-all'>
              WORK WITH ME →
            </button>
          </div>
        </section>

        {/* --- ABOUT SECTION --- */}
        <section className='grid grid-cols-1 lg:grid-cols-2 bg-[#DEDAD3]'>
          <div className='p-10 sm:p-20 lg:p-32 flex flex-col justify-center order-2 lg:order-1'>
            <h2 className='text-5xl sm:text-6xl mb-10 text-[#223814] font-medium'>Hi, I’m Lilac.</h2>
            <p className='text-lg sm:text-xl leading-relaxed mb-12 opacity-90'>
              I'm committed to providing a safe and supportive environment where we can explore your thoughts, feelings, and behaviors. With empathy and guidance, we'll work together to navigate the challenges life throws your way.
            </p>
            <button className='w-fit px-12 py-4 border border-[#243014] tracking-widest uppercase text-sm font-medium hover:bg-[#243014] hover:text-white transition-colors'>
              Let's chat →
            </button>
          </div>
          <div className='order-1 lg:order-2 h-[400px] lg:h-auto'>
            <img src="/images/39.png" className='w-full h-full object-cover' alt="Lilac" />
          </div>
        </section>

        {/* --- FAQs & PROFESSIONAL SECTION (RESPONSIVE STACK) --- */}
        <section className='grid grid-cols-1 lg:grid-cols-2 gap-12 p-6 sm:p-20 max-w-7xl mx-auto'>
<img src={"images/40.png"}  className="w-full h-fit object-cover rounded-sm" />
          <div className="flex flex-col justify-center text-center sm:text-left">
            <h2 className='text-5xl font-semibold mb-12 tracking-tight'>FAQs</h2>
            <div className='border-t border-[#243014]'>
              {["Do you take insurance?", "What are your rates?", "Do you have any openings?"].map((q, i) => (
                <div key={i} className="flex justify-between items-center py-8 border-b border-[#243014] cursor-pointer group">
                  <span className="text-2xl sm:text-3xl font-normal group-hover:opacity-60 transition-opacity">{q}</span>
                  <span className="text-4xl font-light">+</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* --- PROFESSIONAL BACKGROUND --- */}
        <section className='p-10 sm:p-20 lg:p-32 bg-[#E5E0DA] text-center'>
          <h2 className='text-[#223814] text-4xl sm:text-5xl font-medium mb-16'>My Professional Background</h2>
          <div className='max-w-3xl mx-auto border-t border-[#243014]'>
            {["Education", "Licensure", "Certifications"].map((item, idx) => (
              <div key={idx} className='flex justify-between items-center py-8 border-b border-[#243014] cursor-pointer group'>
                <span className='text-2xl sm:text-3xl font-light group-hover:pl-2 transition-all'>{item}</span>
                <span className='text-3xl font-light'>+</span>
              </div>
            ))}
          </div>
        </section>

        {/* --- CTA (GREEN) --- */}
        <section className='bg-[#7E7B46] py-20 sm:py-32 px-6 text-white text-center'>
          <h2 className='text-4xl sm:text-6xl mb-8 font-medium'>Get started today.</h2>
          <p className='max-w-2xl mx-auto text-lg sm:text-xl mb-12 opacity-90 leading-relaxed'>
            Ready to take the first step towards a happier, healthier you? <br className="hidden sm:block" />
            Contact me to book your first session. I look forward to starting this therapeutic journey with you.
          </p>
          <button className='px-9 py-4 border border-white text-sm font-medium tracking-[0.3em] uppercase hover:bg-white hover:text-[#7E7B46] transition-all'>
            Get in Touch →
          </button>
        </section>

        {/* --- FOOTER MAIN --- */}
        <section className='p-12 sm:p-24 lg:p-32 max-w-7xl mx-auto'>
          {/* Mobile Footer (Centered) vs Desktop Footer (Grid) */}
          <div className='flex justify-evenly md:flex flex-col justify-evenly  text-center md:text-left'>
            <div className='flex flex-col items-center  justify-evenly md:items-start'>
              <h3 className='text-4xl mb-10 font-medium'>Lilac Template</h3>
              <p className='text-lg opacity-80'>123 Example Road<br />Minneapolis, MN</p>
              <p className='text-lg mt-8 opacity-80 underline underline-offset-4'>email@example.com</p>
              <p className='text-lg opacity-80'>(555) 555-5555</p>
            </div>
            <div className='flex flex-col items-center md:items-start'>
              <h3 className='text-4xl mb-10 font-medium'>Hours</h3>
              <p className='text-lg opacity-80'>Monday – Friday<br />10am – 6pm</p>
            </div>
            <div className='flex flex-col items-center md:items-start'>
              <h3 className='text-4xl mb-10 font-medium'>Find</h3>
              <ul className='space-y-4 text-xl underline underline-offset-8 decoration-1'>
                <li className='cursor-pointer hover:opacity-50 transition-opacity'>Home</li>
                <li className='cursor-pointer hover:opacity-50 transition-opacity'>Contact</li>
                <li className='cursor-pointer hover:opacity-50 transition-opacity'>Blog</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* --- BOTTOM BAR --- */}
      <footer className='bg-[#E5E0DA] py-16 px-6 text-center text-sm sm:text-base'>
        <div className='flex flex-wrap justify-center gap-x-8 gap-y-4 mb-10 font-medium underline underline-offset-4 decoration-1'>
          <span className="cursor-pointer">Privacy & Cookies Policy</span>
          <span className="cursor-pointer">Good Faith Estimate</span>
          <span className="cursor-pointer">Website Terms & Conditions</span>
          <span className="cursor-pointer">Disclaimer</span>
        </div>
        <div className="space-y-4 text-[#3F5A3A]">
          <p>Website Template Credits: <span className='text-black underline decoration-1 cursor-pointer'>Go Bloom Creative</span></p>
          <p className='opacity-80'>All Rights Reserved © 2024 Your Business Name Here, LLC.</p>
        </div>
      </footer>
    </div>
  )
}

export default Homepage