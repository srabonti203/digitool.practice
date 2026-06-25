import { useState } from "react";
import { TiTick } from "react-icons/ti";

const ProductCard = ({ selected, setSelected, product }) => {
  const [isSelected, setIsSelected] = useState(false);
  const handleBtn = () => {
    setSelected([...selected, product]);
    setIsSelected(true);
  };
  return (
    <div className="w-80 p-3 space-y-2 shadow-sm rounded-3xl flex flex-col">
      <div className="flex items-center justify-between">
        <div className="text-2xl">{product.icon}</div>
        <div
          className={`btn rounded-full ${product.badge === "Best Seller" ? "btn-soft btn-warning" : product.badge === "New" ? "btn-soft btn-success" : "btn-soft btn-primary"}`}
        >
          {product.badge}
        </div>
      </div>
      <h2 className="font-bold text-xl">{product.name}</h2>
      <p>{product.description}</p>
      <p>
        <span className="font-bold">$ {product.price}</span>
        <span>/{product.billing}</span>
      </p>
      <div>
        {product.features.map((feature, index) => {
          return (
            <div key={index} className="flex items-center gap-2">
              <TiTick className="text-green-400"></TiTick>
              <div>{feature}</div>
            </div>
          );
        })}
      </div>
      <button
        onClick={handleBtn}
        disabled={isSelected}
        className="btn btn-primary w-10/12 self-center rounded-full"
      >
        {isSelected ? "Added" : "Buy Now"}
      </button>
    </div>
  );
};

export default ProductCard;
