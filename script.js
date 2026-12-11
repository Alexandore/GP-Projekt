const API_URL = 'https://dummyjson.com/products';

const getAllProducts = async () => {
  const res = await fetch('https://dummyjson.com/products?limit=194');
  const products = await res.json();
  console.log(products);
};

getAllProducts();
const products = await res.json();