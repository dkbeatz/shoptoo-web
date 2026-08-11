import { Facebook, Twitter, Instagram, Youtube, CreditCard, Truck, Shield, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'

// Shop links route to real destinations; the rest (Help/Account/About, socials)
// have no real content behind them yet, so they surface an honest stub instead
// of a fake page.
const shopLinkTo: Record<string, string> = {
  'All Categories': '/search',
  "Today's Deals": '/#flash-deals',
  'Trending': '/search',
  'New Arrivals': '/category/new-arrivals',
  'Best Sellers': '/#best-sellers',
}

const footerLinks = {
  Shop: ['All Categories', 'Today\'s Deals', 'Trending', 'New Arrivals', 'Best Sellers'],
  Help: ['FAQs', 'Shipping Policy', 'Return Policy', 'Privacy Policy', 'Terms of Service'],
  Account: ['My Account', 'Order Tracking', 'Wishlist', 'Cart', 'Settings'],
  About: ['About Us', 'Careers', 'Press', 'Blog', 'Contact Us']
}

export default function Footer() {
  const comingSoon = (label: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    toast(`${label} — coming soon`, { icon: '🚧' })
  }

  return (
    <footer className="bg-gray-900 text-white">
      {/* Trust Badges */}
      <div className="container-custom py-8 border-b border-gray-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-3">
            <Truck className="text-primary-400" size={32} />
            <div>
              <p className="font-semibold">Free Shipping</p>
              <p className="text-sm text-gray-400">On orders over $50</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <CreditCard className="text-primary-400" size={32} />
            <div>
              <p className="font-semibold">Secure Payment</p>
              <p className="text-sm text-gray-400">100% secure</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Shield className="text-primary-400" size={32} />
            <div>
              <p className="font-semibold">Quality Guarantee</p>
              <p className="text-sm text-gray-400">30-day returns</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Headphones className="text-primary-400" size={32} />
            <div>
              <p className="font-semibold">24/7 Support</p>
              <p className="text-sm text-gray-400">Always here to help</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Logo & Description */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-2xl">S</span>
              </div>
              <h2 className="text-2xl font-bold">Shoptoo!</h2>
            </div>
            <p className="text-gray-400 mb-6">
              Your one-stop destination for all shopping needs. Quality products, amazing prices.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Instagram, label: 'Instagram' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  onClick={comingSoon(label)}
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-lg font-semibold mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    {title === 'Shop' ? (
                      <Link
                        to={shopLinkTo[link]}
                        className="text-gray-400 hover:text-primary-400 transition-colors"
                      >
                        {link}
                      </Link>
                    ) : (
                      <a
                        href="#"
                        onClick={comingSoon(link)}
                        className="text-gray-400 hover:text-primary-400 transition-colors"
                      >
                        {link}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 Shoptoo!. All rights reserved.
            </p>
            <div className="flex items-center gap-6 mt-4 md:mt-0">
              <img src="https://www.svgrepo.com/show/499847/payment-visa.svg" alt="Visa" className="h-8" />
              <img src="https://www.svgrepo.com/show/499859/payment-mastercard.svg" alt="Mastercard" className="h-8" />
              <img src="https://www.svgrepo.com/show/499845/payment-paypal.svg" alt="PayPal" className="h-8" />
              <img src="https://www.svgrepo.com/show/499857/payment-applepay.svg" alt="Apple Pay" className="h-8" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
