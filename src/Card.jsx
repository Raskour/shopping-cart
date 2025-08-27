export default function Card({name, price,img, handleAdd}){
    return(
        <div style={{height:'450px', width:'400px', border:'2px solid black'}}>
<h1>{name}</h1>
<p>${price}</p>
<img 
src={img}
alt={name}
/>
<div>
<button onClick={handleAdd}>Add to cart</button>
</div>


        </div>
    )
}