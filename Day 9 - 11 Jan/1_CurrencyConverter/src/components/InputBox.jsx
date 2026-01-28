
function InputBox({
    label,
    amount,
    onCurrencyChange,
    onAmountChange,
    currencyOptions = [],
    selectCurrency = "usd" ,//default currency value selected
    
    className = "",
}) {
   

    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex ${className} `}>
            <div className="w-1/2">
                <label  className="text-black/40 mb-2 inline-block">
                    {label}
                </label>
                <input
                    
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    value = {amount}
                    onChange = {(event) => onAmountChange && onAmountChange(Number(event.target.value))}

                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value = {selectCurrency}
                    onChange={(event)=> onCurrencyChange && onCurrencyChange(event.target.value)} //the plain select currency makes sure that there is some value inside the in it - means it is not undefined, false or empty so it stops js to execute the function for the event
                    >

                {/* //  now we are gonna itterating and production a currency option list dropdown using map function , to write Js after return statement in RFCE We have to use currly braces*/}
                        
                        {
                            currencyOptions.map((currency) =>(
                                <option key ={currency} value={currency}>{currency}</option>
                            ))

                        }
                
                </select>
            </div>
        </div>
    );
}

export default InputBox;
