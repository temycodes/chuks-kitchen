"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className='hidden text-white lg:block bg-primary/30'>
      <div className='max-w-6xl px-8 py-12 mx-auto'>
        <div className='grid grid-cols-4 gap-12'>
          {/* Brand Section */}
          <div>
            <h3 className='mb-4 text-lg font-semibold'>Chuks Kitchen</h3>

            <p className='text-sm leading-relaxed text-white/80'>
              Bringing the authentic taste of Nigeria home, cooked with passion and care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className='mb-4 text-sm font-semibold'>Quick Links</h4>

            <ul className='flex flex-col gap-1 space-y-2 text-sm text-white/80'>
              <Link href='/home' className='cursor-pointer hover:text-white'>
                Home
              </Link>
              <Link href='/home/explore' className='cursor-pointer hover:text-white'>
                Explore
              </Link>
              <Link href='/home/orders' className='cursor-pointer hover:text-white'>
                My orders
              </Link>
              <Link href='/home/account' className='cursor-pointer hover:text-white'>
                Account
              </Link>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className='mb-4 text-sm font-semibold'>Contact Us</h4>

            <ul className='space-y-2 text-sm text-white/80'>
              <li>info@chukskitchen.com</li>
              <li>+234 800 000 0000</li>
              <li>Lagos, Nigeria</li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className='mb-4 text-sm font-semibold'>Follow Us</h4>

            <ul className='space-y-2 text-sm text-white/80'>
              <li className='text-sm cursor-pointer hover:text-white'>Facebook</li>
              <li className='text-sm cursor-pointer hover:text-white'>Instagram</li>
              <li className='text-sm cursor-pointer hover:text-white'>Twitter</li>
            </ul>
          </div>
        </div>

        {/* Bottom Line */}
        <div className='flex items-center justify-between pt-6 mt-10 text-sm border-t border-white/20 text-white/70'>
          <div>© {new Date().getFullYear()} Chuks Kitchen. All rights reserved.</div>
          <button
            className='fixed flex items-center justify-center w-10 h-10 text-white transition-all duration-300 rounded-full shadow-lg bottom-6 right-6 bg-brandBlue'
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
