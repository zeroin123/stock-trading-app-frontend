import React, {useState} from 'react'
import {useUserInfo} from '../user/useUserInfo.js'
import {useStockHistory} from '../stock-history'
import {StockChart} from './StockChart.js'
export const DashboardPage = () =>{
    const [userInfo, setUserInfo] = useUserInfo();
    const {cashValue, numberOfSharesOwned,sharesValue} = userInfo||{};
    const totalValue = (cashValue ?? 0) + (sharesValue ?? 0);
    const stockHistory = useStockHistory() || {}
    const times = Object.keys(stockHistory);
    const closePrices = Object.values(stockHistory);
    const [numberOfSharesValue,setNumberOfSharesValue] = useState(0)
    const buyShares = async()=>{
        const response = await fetch('/stocks/buy',{
            method:'post',
            body: JSON.stringify({numberOfShares:numberOfSharesValue}),
            headers: {'Content-Type':'application/json'}
        })
        if (!response.ok) {
            const error = await response.json();
            alert(error.message);
            return;
        }
        const updatedUserInfo = await response.json()

        setUserInfo(updatedUserInfo);
        setNumberOfSharesValue(0);
        console.log(updatedUserInfo)
    }
    const sellShares = async()=>{
        const response = await fetch('/stocks/sell',{
            method:'post',
            body: JSON.stringify({numberOfShares:numberOfSharesValue}),
            headers: {'Content-Type':'application/json'}
        })
        if (!response.ok) {
            const error = await response.json();
            alert(error.message);
            return;
        }
        const updatedUserInfo = await response.json();
        setUserInfo(updatedUserInfo);
        setNumberOfSharesValue(0);
        console.log(updatedUserInfo)
    }
    return(
        <>
        <h1 className='section-heading'>Stock Trading App!</h1>
        <div className='centered-container'>
            <StockChart
                    x_val = {times} 
                    y_val = {closePrices}/>
            <div className='financial-info-section'>
                <div className='info-item'><strong>Current TESLA Share Prie: </strong>${closePrices[closePrices.length-1]}</div>
                <div className='info-item'><strong>Owned Shares:</strong> {numberOfSharesOwned}</div>
                <div className='info-item'><strong>Cash Balance: </strong>${cashValue}</div>
                <div className='info-item'><strong>Portifolio Value: </strong>${sharesValue}</div>
                <div className='info-item'><strong>Total Value: </strong>${totalValue}</div>
                <div>
                    <input 
                        type = 'number'
                        value = {numberOfSharesValue}
                        className='full-width space-after'
                        onChange={e=>setNumberOfSharesValue(Number(e.target.value))}
                        
                    />
                    <div className='trade-buttons'>
                        <button className='buy-button' onClick = {buyShares} disabled = {numberOfSharesValue<=0}>Buy Shares</button>
                        <button className='sell-button' onClick = {sellShares} disabled = {numberOfSharesValue<=0}>Sell Shares</button>
                    </div>
                    
                </div>
            </div>
        </div>
        </>

    )

}