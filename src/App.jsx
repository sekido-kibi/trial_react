import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

export function App(){
    const [products,setProducts] = useState([]);
    const [productCode,setProductCode] = useState("");
    const [quantity,setQuantity] = useState("");
    const [message,setMessage] = useState("");

    const handleUpdate = (e) => {
        e.preventDefault();
    }
    
        useEffect(()=>{
            fetch("http://localhost:8080/list").then(response => response.json()).then(data => {
                setProducts(data);
            })
            .catch(err => console.error("データ取得時エラー",err));
        },[]);

    const Accordion=({title,children})=>{
        return(
            <details className="accordion-details" open>
                <summary className="accordion--summary">
                    {title}
                </summary>
                <div className="accordion-body">
                    {children}
                </div>
            </details>
        );
    }

    const handleClick = (e) =>{
        e.preventDefault();
        
        fetch("http://localhost:8080/update",{
            method: "POST",
            headers:{
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                product_code:productCode,
                quantity: parseInt(quantity,10),
            }),
        })
        .then((response) => {
            if (!response.ok) {
                return response.text().then(text => {throw new Error(text);});
            }
            return response.text();
        })
        .then((data) => {
            setMessage(data);
            alert("reroad")
            return fetch("http://localhost:8080/list")
        })
        .then((response) => response.json())
        .then((latestProducts) => {
            setProducts(latestProducts);
        })
        .catch((error) => {
            setMessage("エラーが発生しました:"+error.message);
        });
        alert("clicked")
    }
    return (
            <div>
                <Accordion title="商品一覧">
                    {products.map((product, index)=>(
                        <div key={index} style={{borderBottom:"1px solid #ccc",padding:"5px 0"}}>
                            <strong>{product.product_name}</strong>:{product.price}円,{product.quantity}個
                            <span style={{fontSize: "0.8em",color:"#666"}}>({product.product_code})</span>
                        </div>
                    ))}
                    <br />
                </Accordion>
                <form onSubmit={handleClick} >
                    <h3>個数変更</h3>
                    <div>
                        <label>商品コード</label>
                        <input type="text" value={productCode} onChange={(e)=>setProductCode(e.target.value)} placeholder="4901234567895" required />
                    </div>
                    <div>
                        <label>個数</label>
                        <input type="number" value={quantity} onChange={(e)=>setQuantity(e.target.value)} placeholder="1" required />
                    </div>
                    <button type="submit" onClick={handleClick}>update</button>
                    {message && <p>{message}</p>}
                </form>            
            </div>

        );
}

export default App
