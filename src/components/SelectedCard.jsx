const SelectedCard = ({ selectedCart, selected, setSelected }) => {
  const handleRemove = (cart) => {
    const filteredProduct = selected.filter((selectedProduct) => {
      return selectedProduct.name != cart.name;
    });
    setSelected(filteredProduct);
  };
  return (
    <div className="shadow-sm p-3 rounded-3xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-3xl">{selectedCart.icon}</div>
          <div>
            <h3 className="font-bold">{selectedCart.name}</h3>
            <p>$ {selectedCart.price}</p>
          </div>
        </div>
        <div
          onClick={() => handleRemove(selectedCart)}
          className="btn btn-soft btn-error rounded-full"
        >
          Remove
        </div>
      </div>
    </div>
  );
};

export default SelectedCard;
