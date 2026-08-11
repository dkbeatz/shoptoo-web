import { Smartphone, Gift, Star, Download } from 'lucide-react'
import toast from 'react-hot-toast'

export default function MobileAppBanner() {
  const comingSoon = (label: string) => () => toast(`${label} — coming soon`, { icon: '🚧' })

  return (
    <div className="relative bg-gradient-to-r from-gray-900 to-black rounded-1xl md:rounded-1xl overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
      </div>
      
      <div className="relative z-10 p-6 md:p-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Content */}
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-1xl">
                <Smartphone className="text-white" size={32} />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">
                Get the App!
                <span className="block text-lg md:text-xl text-primary-300 font-normal">
                  Better shopping experience
                </span>
              </h2>
            </div>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-500/20 rounded-full flex items-center justify-center">
                  <Gift size={18} className="text-primary-300" />
                </div>
                <p className="text-gray-300">Exclusive app-only deals & discounts</p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-500/20 rounded-full flex items-center justify-center">
                  <Star size={18} className="text-primary-300" />
                </div>
                <p className="text-gray-300">Early access to flash sales & new arrivals</p>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-5 h-5 text-primary-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                  </svg>
                </div>
                <p className="text-gray-300">Faster checkout & personalized recommendations</p>
              </div>
            </div>
            
            {/* App Store Buttons */}
            <div className="flex flex-wrap gap-4">
              <button onClick={comingSoon('App Store download')} className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-xl transition-colors group">
                <div className="text-2xl">📱</div>
                <div className="text-left">
                  <p className="text-xs text-gray-400">Download on the</p>
                  <p className="font-bold">App Store</p>
                </div>
                <Download size={20} className="group-hover:translate-y-1 transition-transform" />
              </button>

              <button onClick={comingSoon('Google Play download')} className="flex items-center gap-3 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-xl transition-colors group">
                <div className="text-2xl">▶️</div>
                <div className="text-left">
                  <p className="text-xs text-gray-400">GET IT ON</p>
                  <p className="font-bold">Google Play</p>
                </div>
                <Download size={20} className="group-hover:translate-y-1 transition-transform" />
              </button>
            </div>
          </div>
          
          {/* Phone Mockup */}
          <div className="relative">
            <div className="relative w-64 md:w-80">
              {/* Phone Frame */}
              <div className="relative bg-gray-800 rounded-[40px] p-4 shadow-2xl">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl"></div>
                
                {/* Screen */}
                <div className="bg-gradient-to-b from-primary-500/20 to-emerald-500/20 rounded-[32px] overflow-hidden">
                  <div className="p-6">
                    {/* App Header */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-lg"></div>
                        <span className="text-white font-bold">Shoptoo!</span>
                      </div>
                      <div className="text-xs text-gray-300">Scan & Shop</div>
                    </div>
                    
                    {/* QR Code Placeholder */}
                    <div className="bg-white p-4 rounded-2xl mb-4">
                      <div className="grid grid-cols-4 gap-1">
                        {Array.from({ length: 16 }).map((_, i) => (
                          <div key={i} className={`aspect-square rounded-sm ${
                            Math.random() > 0.5 ? 'bg-gray-900' : 'bg-transparent'
                          }`}></div>
                        ))}
                      </div>
                    </div>
                    
                    <p className="text-center text-sm text-gray-300">Scan to download the app</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-r from-primary-500 to-emerald-500 rounded-2xl flex items-center justify-center animate-float">
                <span className="text-2xl">🔥</span>
              </div>
              
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-r from-accent-500 to-orange-500 rounded-xl flex items-center justify-center animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-xl">🎁</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}