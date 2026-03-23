import { useState } from "react";

function Navbar() {

const [menuOpen, setMenuOpen] = useState(false)

return (

<nav className="bg-black text-white px-8 py-4">

<div className="flex justify-between items-center">

<h1 className="text-2xl font-bold">Loxi</h1>

<ul className="hidden md:flex gap-8 text-gray-300">

<li className="hover:text-white cursor-pointer">Home</li>
<li className="hover:text-white cursor-pointer">Services</li>
<li className="hover:text-white cursor-pointer">Pages</li>
<li className="hover:text-white cursor-pointer">Contact</li>

</ul>

<button
className="md:hidden text-2xl"
onClick={() => setMenuOpen(!menuOpen)}
>
☰
</button>

</div>

{menuOpen && (

<div className="mt-4 flex flex-col gap-4 md:hidden text-gray-300">

<li className="hover:text-white cursor-pointer">Home</li>
<li className="hover:text-white cursor-pointer">Services</li>
<li className="hover:text-white cursor-pointer">Pages</li>
<li className="hover:text-white cursor-pointer">Contact</li>

</div>

)}

</nav>

)

}

export default Navbar