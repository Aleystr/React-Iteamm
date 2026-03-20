import { useEffect, useState } from 'react'

export default function Contador (){
    const [count, setCount] = useState(0);


    /*useEffect(() => {
        const interval = setInterval(() => {
            setCount(prev => prev + 1);
        }, 0.1); // 
        return () => clearInterval(interval);
    }, []);*/


    return (
        <div className='Contador'>
            <p>Você clicou {count} vezes</p>
            <button onClick={() =>setCount(count => count + 1)}>
                +1
            </button>
        </div>
    );
}

