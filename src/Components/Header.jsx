'use client'
import { usePathname } from 'next/navigation'
import Link from 'next/link';

const Header = () => {
    const pathname = usePathname();
    console.log(pathname)

    const links = <>
        <li><Link className={`${pathname==='/' ? 'text-orange-600 font-bold' : ''}`} href={'/'}>Home</Link></li>
        <li><Link className={`${pathname==='/foods-cc' ? 'text-orange-600 font-bold' : ''}`} href={'/foods-cc'}>Foods CC</Link></li>
        <li><Link className={`${pathname==='/foods-sc' ? 'text-orange-600 font-bold' : ''}`} href={'/foods-sc'}>Food SC</Link></li>
        <li><Link className={`${pathname==='/about' ? 'text-orange-600 font-bold' : ''}`} href={'/about'}>About</Link></li>
        <li><Link className={`${pathname==='/contact' ? 'text-orange-600 font-bold' : ''}`} href={'/contact'}>Contact</Link></li>
    </>


    return (
        <div>
            <div className="navbar bg-base-100 shadow-sm">
                <div className="navbar-start">
                    <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost sm:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                    </div>
                    <a className="btn btn-ghost text-xl text-red-600 font-extrabold">Foody</a>
                </div>
                <div className="navbar-center hidden sm:flex">
                    <ul className="menu menu-horizontal px-1">
                        {links}
                    </ul>
                </div>
                <div className="navbar-end">
                    <a className="btn">Button</a>
                </div>
            </div>
        </div>
    );
};

export default Header;