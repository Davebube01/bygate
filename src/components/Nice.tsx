import React from 'react'

export default function Nice() {
  return (
    <div className="flex-1 p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Main Yellow Card */}
            <div className="bg-[#FFD700] rounded-2xl p-6 flex flex-col col-span-1 text-black relative overflow-hidden">
              <h3 className="font-bold text-lg">Active Sessions</h3>
              <p className="text-sm opacity-80 mt-1">Real-time data</p>
              
              <div className="mt-auto flex justify-center">
                <div className="w-32 h-32 rounded-full border-[12px] border-black/10 flex items-center justify-center relative">
                  <div className="absolute inset-0 rounded-full border-[12px] border-black border-l-transparent -rotate-45"></div>
                  <span className="text-3xl font-extrabold">12k</span>
                </div>
              </div>
            </div>

            {/* Middle Top Image Card Placeholder */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-800 rounded-2xl p-6 flex flex-col justify-end relative overflow-hidden shadow-inner">
               <div className="absolute inset-0 opacity-30 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')]"></div>
               <div className="relative z-10 bg-black/40 backdrop-blur-sm rounded-xl p-3 inline-block w-max text-xs font-bold text-white uppercase tracking-widest border border-white/10">
                 View Analytics
               </div>
            </div>

            {/* Right Top Card - Growth */}
            <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-zinc-800 flex flex-col">
              <h3 className="font-bold text-white text-lg">Growth Rate</h3>
              <p className="text-xs text-zinc-500">Weekly progression</p>
              
              <div className="flex justify-between mt-6">
                {['M', 'T', 'W'].map((day, i) => (
                   <div key={day} className={`w-12 h-14 rounded-lg flex items-center justify-center font-bold text-sm ${i === 1 ? 'bg-primary text-black' : 'bg-zinc-800 text-zinc-400'}`}>
                     {day}
                   </div>
                ))}
              </div>

              <div className="mt-auto">
                <span className="text-zinc-500 text-sm">Target</span>
                <div className="text-5xl font-extrabold text-white mt-1">59%</div>
              </div>
            </div>

            {/* Left Bottom Card - Wave Chart */}
            <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-zinc-800 flex flex-col col-span-1 md:col-span-2 relative overflow-hidden">
               <h3 className="font-bold text-white text-lg">Revenue</h3>
               <div className="mt-2 text-4xl font-extrabold text-white">567%</div>
               <p className="text-xs text-green-500 mt-1">+12% from last week</p>

               <svg className="absolute bottom-0 left-0 w-full h-32 text-primary/80" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none">
                 <path d="M0 100V50C20 80 40 10 60 40C80 70 100 30 100 30V100H0Z" fill="currentColor" fillOpacity="0.2"/>
                 <path d="M0 50C20 80 40 10 60 40C80 70 100 30 100 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
               </svg>
            </div>

            {/* Right Bottom Card - Bar Chart */}
            <div className="bg-[#1a1a1a] rounded-2xl p-6 border border-zinc-800 flex flex-col">
              <h3 className="font-bold text-white text-lg">Customer Activity</h3>
              <div className="flex-1 flex items-end justify-between mt-6 gap-2">
                {[40, 70, 30, 90, 50, 60].map((h, i) => (
                  <div key={i} className={`w-full rounded-t-sm ${i === 3 ? 'bg-yellow-500' : 'bg-zinc-700'}`} style={{ height: `${h}%` }}></div>
                ))}
              </div>
            </div>

          </div>
  )
}
