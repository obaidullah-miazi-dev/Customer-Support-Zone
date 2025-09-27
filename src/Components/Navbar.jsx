import React from 'react';
import Container from './Container';

const Navbar = () => {
    return (
        <div className='shadow-sm'>
            <Container>
                <nav className="px-8 py-4 flex justify-between items-center">
                    <a href='body' className="md:text-xl text-sm font-bold cursor-pointer">CS — Ticket System</a>
                    <div className="md:flex hidden items-center gap-6 font-semibold">
                        <a href="#home" className="text-gray-500">
                            Home
                        </a>
                        <a href="#" className="text-gray-500">
                            FAQ
                        </a>
                        <a href="#" className="text-gray-500">
                            Changelog
                        </a>

                        <a href="#" className="text-gray-500">
                            Blog
                        </a>

                        <a href="#footer" className="text-gray-500">
                            Download
                        </a>

                        <a href="#footer" className="text-gray-500">
                            Contact
                        </a>
                        <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-lg hover:cursor-pointer">
                            + New Ticket
                        </button>
                    </div>

                    {/* daisy ui drawer  */}
                    <div className="block md:hidden">
                        <div className="drawer">
                            <input id="my-drawer" type="checkbox" className="drawer-toggle" />
                            <div className="drawer-content">
                                <label htmlFor="my-drawer" className="btn  drawer-button">🟰</label>
                            </div>
                            <div className="drawer-side">
                                <label htmlFor="my-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                                <ul className="menu bg-base-200 space-y-3 pt-8 text-base-content min-h-full w-40 p-4">

                                    <a href="#home" className="text-gray-500">
                                        Home
                                    </a>
                                    <a href="#" className="text-gray-500">
                                        FAQ
                                    </a>
                                    <a href="#" className="text-gray-500">
                                        Changelog
                                    </a>

                                    <a href="#" className="text-gray-500">
                                        Blog
                                    </a>

                                    <a href="#footer" className="text-gray-500">
                                        Download
                                    </a>

                                    <a href="#footer" className="text-gray-500">
                                        Contact
                                    </a>
                                    <button className="bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-lg hover:cursor-pointer">
                            + New Ticket
                        </button>
                                </ul>
                            </div>
                        </div>
                    </div>
                </nav>
            </Container>
        </div>
    );
};

export default Navbar;