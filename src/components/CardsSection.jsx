import { use, useState } from "react";
import ProductCard from "./ProductCard";
import SelectedCard from "./SelectedCard";

const CardsSection = ({ productPromise }) => {
  const products = use(productPromise);
  console.log(products);
  const [btnType, setBtnType] = useState("products");
  const [selected, setSelected] = useState([]);
  const handlePrice = selected.reduce((total, product) => {
    return total + product.price;
  }, 0);
  return (
    <div className="space-y-4 flex flex-col items-center w-full">
      <div className="font-bold text-3xl">Premium Digital Tools</div>
      <div className="flex items-center gap-6">
        <button
          onClick={() => setBtnType("products")}
          className={`btn rounded-full ${btnType === "products" ? "bg-blue-500" : ""}`}
        >
          Products
        </button>
        <button
          onClick={() => setBtnType("cart")}
          className={`btn rounded-full ${btnType === "cart" ? "bg-blue-500" : ""}`}
        >
          Cart ({selected.length})
        </button>
      </div>
      <div className="space-y-4 flex flex-col w-full">
        {btnType === "products" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map((product) => {
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  selected={selected}
                  setSelected={setSelected}
                ></ProductCard>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col p-5 space-y-3 items-start">
            <h2 className="self-start">Your Cart</h2>
            <div className="w-full space-y-3">
              {selected.map((selectedCart) => (
                <SelectedCard
                  key={selectedCart.id}
                  selected={selected}
                  setSelected={setSelected}
                  selectedCart={selectedCart}
                  handlePrice={handlePrice}
                ></SelectedCard>
              ))}
            </div>
            <div className="flex items-center justify-between w-full">
              <p>Total :</p>
              <p className="font-bold">$ {handlePrice}</p>
            </div>
            <button className="btn btn-primary w-full rounded-full">
              Procced to checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CardsSection;
