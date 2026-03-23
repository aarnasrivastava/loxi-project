function Team() {
  const members = [
    {img:"https://randomuser.me/api/portraits/women/1.jpg",name:"Sarah"},
    {img:"https://randomuser.me/api/portraits/men/2.jpg",name:"David"},
    {img:"https://randomuser.me/api/portraits/women/3.jpg",name:"Anna"},
    {img:"https://randomuser.me/api/portraits/men/4.jpg",name:"Chris"},
    {img:"https://randomuser.me/api/portraits/women/5.jpg",name:"Julia"},
    {img:"https://randomuser.me/api/portraits/men/6.jpg",name:"Ryan"},
    {img:"https://randomuser.me/api/portraits/women/7.jpg",name:"Emma"},
    {img:"https://randomuser.me/api/portraits/men/8.jpg",name:"Leo"},
  ];

  return (
    <section className="bg-black text-white py-20 px-8">

      <h2 className="text-center text-3xl font-bold mb-12">
        Meet our leadership <br/> preparing for your success
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 justify-items-center">

        {members.map((m,i)=>(
          <div key={i} className="text-center">

            <div className="w-24 h-24 rotate-45 overflow-hidden border border-gray-600">
              <img
                src={m.img}
                className="w-full h-full object-cover -rotate-45 scale-150"
              />
            </div>

            <p className="mt-4 text-sm">{m.name}</p>

          </div>
        ))}

      </div>

    </section>
  )
}

export default Team