import React, { forwardRef, useState } from 'react';
import { AiOutlineFacebook, AiOutlineYoutube } from 'react-icons/ai';
import { FaLinkedinIn } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = forwardRef((props, ref) => {
  const [email, setEmail] = useState('');
  const currentYear = new Date().getFullYear();

  const handleSubscribe = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      alert("Please enter your email address to subscribe.");
    } else if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
    } else {
      alert(`Thank you for subscribing with ${email}! You'll receive our daily updates.`);
      setEmail('');
    }
  };

  return (
    <div className="w-full text-white bg-black border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="w-full">
          <h2 className="text-2xl sm:text-3xl mb-4 font-medium">
            Subscribe to our <span className="text-[#fc444a]">Newsletter</span> for <span className="text-[#fc444a]">daily updates</span>
          </h2>
          <p className="text-gray-400 mb-6 text-sm sm:text-base">
            Stay informed with the latest news and insights delivered directly to your inbox.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-end sm:gap-4">
            <div className="flex-1">
              <label htmlFor="email-subscribe" className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>
              <input
                id="email-subscribe"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-black text-gray-200 border-b border-gray-600 focus:border-[#fc444a] outline-none text-base px-2 py-2 w-full transition-colors duration-200"
                aria-label="Email address for newsletter subscription"
              />
            </div>
            <button
              onClick={handleSubscribe}
              ref={ref}
              className="uppercase text-base font-medium border border-[#fc444a] text-[#fc444a] rounded-md px-6 py-2.5 hover:text-white hover:bg-[#fc444a] cursor-pointer transition-colors duration-200 mt-4 sm:mt-0"
              aria-label="Subscribe to newsletter"
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <footer className="text-center py-6 px-4 border-t border-gray-800">
        <div className="flex flex-col sm:flex-row items-center justify-between max-w-6xl mx-auto">
          <div className="flex flex-wrap gap-6 justify-center text-[#fc444a] mb-4 sm:mb-0">
            <a href="#" className="hover:text-white transition-colors duration-200" aria-label="Facebook">
              <AiOutlineFacebook size={24} />
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200" aria-label="YouTube">
              <AiOutlineYoutube size={24} />
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200" aria-label="Twitter">
              <FaXTwitter size={24} />
            </a>
            <a href="#" className="hover:text-white transition-colors duration-200" aria-label="LinkedIn">
              <FaLinkedinIn size={24} />
            </a>
          </div>
          
          <p className="text-sm font-light text-slate-400">
            Designed and Developed by <a href="#" className="underline hover:text-[#fc444a] transition-colors duration-200">Onkar</a> © {currentYear}
          </p>
        </div>
      </footer>
    </div>
  );
});

export default Footer;