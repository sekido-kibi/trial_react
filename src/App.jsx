import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

export function App(){
    const [products,setProducts] = useState([]);
    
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

    const handleClick = () =>{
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
                    <br /><button onClick={handleClick}>push</button>
                </Accordion>
            </div>
        );
}

export default App
