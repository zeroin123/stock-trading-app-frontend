import React from 'react';
import Plot from 'react-plotly.js'

export const StockChart = ({x_val,y_val}) =>(
    <Plot
        data ={[{
            x:x_val,
            y:y_val,
            type: 'scatter',
            mode: 'lines',
            marker: {color:'green'}
        }]} 
        layout = {{width:900, height: 400, title: 'Tesla Stock History'}}
        options = {{displaylogo: false}} />
)