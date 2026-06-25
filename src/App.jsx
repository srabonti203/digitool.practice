import { Suspense } from "react";
import CardsSection from "./components/CardsSection";

const fetchProduct = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const productPromise = fetchProduct();
  return (
    <div className="flex flex-col items-center justify-center space-y-5 w-10/12 mx-auto shadow-sm p-5 mt-10 rounded-3xl">
      <div className="flex flex-col items-center justify-center w-full">
        <Suspense
          fallback={
            <div className="flex flex-col items-center justify-center">
              <span className="loading loading-infinity loading-xl"></span>
            </div>
          }
        >
          <CardsSection productPromise={productPromise} />
        </Suspense>
      </div>
    </div>
  );
}

export default App;
