'use client'
import Link from "next/link";
import Logo from "../Logo/Logo";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 mt-10">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex items-center justify-center md:justify-start">
            <Link href="/" className="flex items-center">
              <Logo />
            </Link>
          </div>
          <ul className="flex flex-wrap justify-center items-center mt-6 md:mt-0 gap-6 text-sm font-medium text-gray-500">
            <li><Link href="/about" className="hover:text-primary-600 transition-colors">About</Link></li>
            <li><a href="#" className="hover:text-primary-600 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-primary-600 transition-colors">Licensing</a></li>
            <li><a href="#" className="hover:text-primary-600 transition-colors">Contact</a></li>
          </ul>
        </div>
        <hr className="my-8 border-gray-100" />
        <div className="text-center md:flex md:items-center md:justify-between">
          <span className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} <a href="https://skwebs.github.io/" className="hover:underline">SK Webs</a>. All Rights Reserved.
          </span>
          <div className="mt-4 md:mt-0 flex justify-center space-x-4 text-gray-400">
             {/* Social icons placeholder */}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
