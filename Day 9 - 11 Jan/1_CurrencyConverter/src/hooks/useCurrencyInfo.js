
import {useState, useEffect} from "react";

function useCurrencyInfo(currency){
    const [data, setData] = useState({}) //this is for storing the incoming data from the currency API

    useEffect(()=>{
        let url = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`
        
        fetch(url)
        .then((res)=> res.json())
        .then((res)=> setData(res[currency]))

    }, [currency]) //currency is the main dependency here 

    console.log(data)
    return data

}

export default useCurrencyInfo;