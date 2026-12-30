import { Link, Outlet } from 'react-router-dom';
const categories = ["Grooming","Shirt","Trousers","Jewellery"];
function Category(){
  return(
    <>
      <ul>
        {categories.map((c)=>(
          <li key={c}>
             <Link to={`/women/${c.toLowerCase()}`}>{c}</Link>  
          </li>
        ))}
      </ul>
       <Outlet/>
    </>
  )
}
export default Category;