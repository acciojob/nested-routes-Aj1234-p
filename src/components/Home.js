import { Link } from "react-router-dom";
function Home(){
  return(
    <> 
    <nav>
      <li> <Link to="/">Home</Link></li>
      <li> <Link to="/women">Women</Link></li>
    </nav>
    </>
  )
}

export default Home;