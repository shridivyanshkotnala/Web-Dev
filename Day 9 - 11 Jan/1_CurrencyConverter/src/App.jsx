import { useState } from 'react'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import InputBox from './components/InputBox'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to , setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)  //for accessing currency options
  
  //for swapping the from and to
  const swap = () =>{
    setFrom(to)
    setTo(from)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }

  const convert = () => {
  if (!currencyInfo[to]) return
  setConvertedAmount(amount * currencyInfo[to])}

  
    return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://americancompass.org/wp-content/uploads/2025/02/AdobeStock_52149432-scaled.jpeg')`
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5  bg-white/80">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault(); //this actually prevent default functioning of form which is "redirection to a url etc" - so it stops its default functioning - instead we will just call convert function
                            convert()
                           
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amount={amount}
                                onAmountChange={(value)=>{setAmount(value)}}
                                //remember dont confuse - from and to are just only related to the currency change and dont have role in the numerical coversion rate
                                onCurrencyChange={(currency) =>{setFrom(currency)}}
                                selectCurrency={from}
                                currencyOptions={options}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"

                                onClick={swap}
                                
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                onAmountChange={(value)=>{setConvertedAmount(value)}}
                                //remember dont confuse - from and to are just only related to the currency change and dont have role in the numerical coversion rate
                                onCurrencyChange={(currency) =>{setTo(currency)}}
                                selectCurrency={to}
                                currencyOptions={options}
                                
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert 
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default App
