import { BrowserRouter,Routes,Route } from "react-router-dom";
import Home from './Home';
import Category from './Category';
import CategoryPage from "./CategoryPage";
function App(){
   return(
    <>
     <ul>
       <BrowserRouter>
            <Home/>
          <Routes>
            <Route path="/women" element={<Category></Category>}>
                 <Route path=":category" element={<CategoryPage></CategoryPage>}/>
             </Route>
          </Routes>
       </BrowserRouter>
     </ul>
    </>
   )
}
export default App; 