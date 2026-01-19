import Image from "next/image";
import Slider from "./components/Slider";
import ProductList from "./components/ProductList";
import CategoryList from "./components/CategoryList";
import NewProductlist from "./components/NewProductlist";

export default function HomePage() {
  return (
    <div>
      <Slider/>

      <div className="container space-y-10 mt-10">
        <h2 className="text-3xl ">Feature Products</h2>
        <ProductList/>
      </div>
      <div className=" space-y-10 mt-10">
        <h2 className="text-3xl container">Category</h2>
        <CategoryList/>
      </div>
      <div className="container space-y-10 mt-10">
        <h2 className="text-3xl ">New Products</h2>
        <NewProductlist/>
      </div>
    </div>
  );
}
