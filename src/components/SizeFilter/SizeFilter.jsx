import "./SizeFilter.css";

function SizeFilter() {

const sizes=["S","M","L","XL","XXL"];

return(

<div className="sizes">

{sizes.map((size,index)=>(

<button key={index}>

{size}

</button>

))}

</div>

)

}

export default SizeFilter;