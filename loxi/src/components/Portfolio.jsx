function Portfolio(){

const items=[
"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
"https://images.unsplash.com/photo-1492724441997-5dc865305da7",
"https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
"https://images.unsplash.com/photo-1492724724894-7464c27d0ceb"
]

return(

<section className="bg-black text-white py-20 px-8">

<h2 className="text-center text-3xl font-bold mb-12">
We are your one stop solution for building brands
</h2>

<div className="grid md:grid-cols-2 gap-6">

{items.map((img,i)=>(
<img key={i} src={img} className="rounded-lg"/>
))}

</div>

</section>

)

}

export default Portfolio