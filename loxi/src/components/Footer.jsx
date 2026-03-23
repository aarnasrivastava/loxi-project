function Footer(){

return(

<footer className="bg-black text-white px-8 py-16 border-t border-gray-800">

<div className="flex justify-between items-center mb-10">

<h3 className="text-xl">Subscribe to our newsletter</h3>

<div className="flex gap-2">
<input className="bg-gray-900 px-4 py-2"/>
<button className="bg-red-500 px-4 py-2">Subscribe</button>
</div>

</div>

<div className="grid md:grid-cols-4 gap-8 text-gray-400">

<div>
<h4 className="text-white mb-4">Loxi</h4>
<p>Creative digital agency</p>
</div>

<div>
<h4 className="text-white mb-4">Quick Links</h4>
<p>Home</p>
<p>Services</p>
<p>Contact</p>
</div>

<div>
<h4 className="text-white mb-4">Resources</h4>
<p>Blog</p>
<p>Privacy</p>
</div>

<div>
<h4 className="text-white mb-4">Contact</h4>
<p>info@loxi.com</p>
</div>

</div>

</footer>

)

}

export default Footer