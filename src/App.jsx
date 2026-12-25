import { ProductList } from "./components/ProductList";
const products = [
  {
    id: 1,
    name: "Vermicompost 10lb Bag",
    price: 18.99,
    category: "Soil & Amendments",
    inStock: true,
  },
  {
    id: 2,
    name: "Live Snake Plant",
    price: 24.50,
    category: "Houseplants",
    inStock: true,
  },
  {
    id: 3,
    name: "Live Rose Stem Cuttings",
    price: 34.99,
    category: "Propagation",
    inStock: true,
  },
  {
    id: 4,
    name: "12 in. Rosemary Plant",
    price: 19.88,
    category: "Live-Plant",
    inStock: true,
  },
  {
    id: 5,
    name: "50 Hibiscus Seeds",
    price: 9.99,
    category: "Propagation",
    inStock: false,
  },
  {
    id: 6,
    name: "12 in. Rose Bush",
    price: 34.99,
    category: "Live-Plant",
    inStock: true,
  }
];

function App() {
  return (
    <div className="app">
      <h1>Kayla's Plant Shop</h1>
      <p>Live, Healthy, Plants.</p>
      <ProductList products={products} />
    </div>
  );
}

export default App;