function Hero() {
  return (

<section className="px-8 py-20">

<div className="grid md:grid-cols-2 gap-10 items-center">

<div>

<h1 className="text-5xl md:text-7xl font-bold leading-tight">
Revolutionizing <br/>
Your Digital <br/>
Experience
</h1>

<p className="text-gray-400 mt-6 max-w-lg">
We provide modern digital solutions that help businesses grow and
create amazing user experiences.
</p>

<div className="mt-8 flex gap-4">

<button className="bg-blue-500 px-6 py-3 rounded-lg">
Get Started
</button>

<button className="border border-gray-500 px-6 py-3 rounded-lg">
Learn More
</button>

</div>

</div>

<div className="flex justify-center">

<img
src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
className="rounded-xl w-full max-w-md"
/>

</div>

</div>

</section>

  )
}

export default Hero