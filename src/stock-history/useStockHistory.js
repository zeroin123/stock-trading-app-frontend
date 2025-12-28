import {useState,useEffect} from 'react'

const zip = (keys, values) =>
    keys.reduce((acc,key,i)=>({
        ...acc,
        [key]: values[i],
    }),{})

export const useStockHistory = () =>{
    const [stockHistory, setStockHistory] = useState([])
    
    useEffect(()=>{
        const loadStockHistory = async()=>{
            const response = await fetch('/stock-history')
            const fullHistory = await response.json();
            const times = Object.keys(fullHistory['Time Series (Daily)']);
            const closePrices = Object.values(fullHistory['Time Series (Daily)'])
            .map(obj=>obj['4. close'])
            setStockHistory(zip(times,closePrices));
        }
        loadStockHistory();
    },[])
    return stockHistory;
}