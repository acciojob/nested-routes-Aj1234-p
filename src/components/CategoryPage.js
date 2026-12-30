import { useParams } from "react-router-dom";

function CategoryPage(){
  const {category} = useParams()
   return <h2>{category}</h2>
}
export default CategoryPage;