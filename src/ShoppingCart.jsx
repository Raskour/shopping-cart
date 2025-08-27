export default function ShoppingCart({products}){
    return(
        <div style={{height:'400px', width:'400px', border:'2px solid black'}}>
            <h1>Shopping cart</h1>
        <p>You have {products.length} products in your cart</p>
        <ul>
{products.map(product => (
    <li>
        {product.name} -${product.price}-Quantity{}
    </li>
))}
        </ul>
        <p>Total Price:${totalPrice(products)}</p>
       
        </div>
    )
}

function totalPrice(products){
  let total = 0;
    for(let i=0; i<products.length; i++){
        total+= products[i].price;
        
    }
    return total.toFixed(2);
}
  
// function totalPrice(products) {
//   let total = 0;
//   for (const product of products) {
//     total += product.price;
//   }
//   return total.toFixed(2); // ✅ rounds to 2 decimal places
// }