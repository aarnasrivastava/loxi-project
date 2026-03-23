import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Features from "./components/Features"
import Team from "./components/Team"
import Testimonials from "./components/Testimonials"
import Portfolio from "./components/Portfolio"
import Pricing from "./components/Pricing"
import Blog from "./components/Blog"
import Footer from "./components/Footer"

function App(){
return(
<div className="bg-black text-white">

<Navbar/>
<Hero/>
<Services/>
<Features/>
<Team/>
<Testimonials/>
<Portfolio/>
<Pricing/>
<Blog/>
<Footer/>

</div>
)
}

export default App