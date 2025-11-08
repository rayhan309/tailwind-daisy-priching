import { TableOfContents, X } from "lucide-react";
import { useState } from "react";

const MyNavber = () => {

    const [open, setOpen] = useState(false)

    return (
        <nav className="flex justify-between items-center px-5 mb-4 shadow-xl py-3.5">
            <span onClick={() => setOpen(!open)} className="flex gap-2 items-center">
                {
                    open ? <X className="block md:hidden pt-2"></X> : <TableOfContents className="block md:hidden pt-2"></TableOfContents>
                }
                <h2 className="text-2xl font-bold text-gray-600">programmign</h2>
            </span>

            <ul className={`absolute -top-24 bg-amber-200 p-2 duration-1000 rounded-xl z-40 md:hidden ${open && 'top-12'}`}>
                <li className="text-gray-500 hover:bg-gray-600 hover:text-white font-normal"><a href="/home">Home</a></li>
                <li className="text-gray-500 hover:bg-gray-600 hover:text-white font-normal"><a href="/about">About</a></li>
                <li className="text-gray-500 hover:bg-gray-600 hover:text-white font-normal"><a href="/contact">Cotact</a></li>
            </ul>

            <div className="hidden md:block">
                <ul className="flex gap-5">
                    <li className="text-gray-500 font-normal"><a href="/home">Home</a></li>
                    <li className="text-gray-500 font-normal"><a href="/about">About</a></li>
                    <li className="text-gray-500 font-normal"><a href="/contact">Cotact</a></li>
                </ul>
            </div>

            <button className="btn text-gray-600 font-medium">Log in</button>
        </nav>
    );
};

export default MyNavber;