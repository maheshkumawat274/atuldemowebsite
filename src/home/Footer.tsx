import { Play, Mail, Phone, MapPin, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";


export default function Footer() {
  return (
    <footer className="bg-zinc-950 pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-500 rounded-lg flex items-center justify-center">
                <Play className="text-white fill-current" size={20} />
              </div>
              <span className="text-2xl font-bold text-white">Netflect</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8">
              Premium Video Editing & Creative Solutions for Creator & Business
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com/company/netflect-media" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white transition-all">
                <Linkedin size={20} />
              </a>
              <a href="https://www.instagram.com/netflectmedia/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://x.com/netflectmedia" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white transition-all">
                <Twitter size={20} />
              </a>
              <a href="http://www.facebook.com/netflectmedia" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-purple-600 hover:text-white transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Our Services</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Podcast Video Editing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Shorts & Reels Video Editing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Long Form Video Editing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Done For You</a></li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Blogs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Newsletter</a></li>
              <li><a href="/case-study" className="text-gray-400 hover:text-purple-400 transition-colors">Case Study</a></li>
              <li><a href="/testimonials" className="text-gray-400 hover:text-purple-400 transition-colors">Testimonials</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-purple-400 transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-gray-400 hover:text-purple-400 transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Terms & Condition</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Connect with Us</h4>
            <ul className="space-y-6">
              <li className="flex gap-3 text-gray-400">
                <MapPin className="flex-shrink-0 text-purple-500" size={20} />
                <span>G-1, Ground Floor, D-42, D Block, Sector 2, Noida, Gautam Buddha Nagar, Uttar Pradesh 201301, India.</span>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Phone className="flex-shrink-0 text-purple-500" size={20} />
                <a href="tel:+919355700614" className="hover:text-white transition-colors">+91 9355700614</a>
              </li>
              <li className="flex gap-3 text-gray-400">
                <Mail className="flex-shrink-0 text-purple-500" size={20} />
                <a href="mailto:info@netflectmedia.com" className="hover:text-white transition-colors">info@netflectmedia.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Netflect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
