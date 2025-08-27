import { useEffect, useState } from 'react';
import './App.css';
import ShoppingCart from './ShoppingCart';
import Card from './Card';
import fetchProducts from './api.mock/products-api';
import {useQuery} from '@tanstack/react-query';

function App() {
  
  const [cartProducts, setCartProducts] = useState([])
  // const [products, setProducts] = useState([]);

  // useEffect(()=>{
  // async function loadProducts(){
  //   try{
  //     const res = await fetchProducts();
     
  //     setProducts(res)
  //   }catch(err){
  //     console.error("Error fetching products", err)
  //   }  }
  // loadProducts()
  // }, [])

  //using React-Query to fetch data
  const {
    data: products = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });

  function handleAdd(id){
const addedProduct = products.find(product => product.id === id)
setCartProducts((prev) => [...prev, addedProduct])

  }

  if(isLoading) return <p>
    Loading Products..
  </p>

  if(isError) return (
    <div><p>Failed to load products</p>
    <div>{error?.message || error}</div>
  <button onClick={() =>  refetch()}>Retry</button></div>
  
)

  return (
    <div className="App">
    <h1>Coffee Shop</h1>
    <div style={{display:'flex', direction:'row', gap:'10px', marginLeft:'10px', marginRight:'10px', marginBottom:'20px'}} >
      {products.map((product) => (
        
     <Card
      key={product.id}
     name ={product.name}
      price={product.price}
      img={product.image}
      handleAdd={() => handleAdd(product.id)}
    />
      
   
      ))}
    </div>
    <div>
      <ShoppingCart products={cartProducts} />
  
    </div>
    </div>
  );
}

export default App;
