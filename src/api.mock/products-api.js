import products from "./products.json"
// simulating an api call with 2sec delay
export default function fetchProducts(){
    return new Promise((resolve) => {
        setTimeout(()=>{
            resolve(products)
        }, 1000)
    })
}