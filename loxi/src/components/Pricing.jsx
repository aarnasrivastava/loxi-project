function Pricing(){

return(

<section className="bg-black text-white py-20 px-8">

<h2 className="text-center text-3xl font-bold mb-12">
Working together to create the next big thing
</h2>

<div className="grid md:grid-cols-3 gap-8">

<div className="bg-gray-900 p-8 rounded">
<h3 className="text-xl font-bold mb-4">Standard</h3>
<p className="text-gray-400">$29/month</p>
<button className="mt-6 border px-4 py-2">Get Started</button>
</div>

<div className="bg-gray-900 p-8 rounded">
<h3 className="text-xl font-bold mb-4">Business</h3>
<p className="text-gray-400">$59/month</p>
<button className="mt-6 border px-4 py-2">Get Started</button>
</div>

<div className="bg-gray-900 p-8 rounded">
<h3 className="text-xl font-bold mb-4">Premium</h3>
<p className="text-gray-400">$99/month</p>
<button className="mt-6 border px-4 py-2">Get Started</button>
</div>

</div>

</section>

)

}

export default Pricing