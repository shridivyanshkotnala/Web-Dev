import { useEffect } from 'react'
import { useCallback } from 'react'
import { useState , useRef} from 'react'


function App() {
  const [length, setLength] = useState(8)
  const [numbersAllowed, setNumbersAllowed] = useState(false)
  const [spcharAllowed, setSpcharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  //Use callback for re-redering and optimizing the functions - no role to run the function - only defines it.
  const passwordGenerator = useCallback(()=>{
    let pass = ""
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    
    if(numbersAllowed) str+="1234567890"
    if(spcharAllowed) str+="!@#$%^&*()_+-={}[]`~;';,.<>/?"

    for (let i = 1; i<= length; i++){
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char)
    }

    setPassword(pass)

  },[length,numbersAllowed,spcharAllowed,setPassword])

  //UseEffect for actually running the callback functions
  useEffect(()=>{passwordGenerator()},[length, spcharAllowed,numbersAllowed, passwordGenerator])

  //UseRef Use in Copying text

  const passwordRef = useRef(null)

  const copyToClipboard = useCallback(()=>{
    passwordRef.current?.select(); //it is just of referencing and talking between action to perform between input password field 
    window.navigator.clipboard.writeText(password) //actually this is the only window function that is actually copying the text, the password ref has no role in copying
  },[password])

  
  

  return (
    <>
      <div className=' w-4xl h-[40vh] bg-red-500 m-45 mx-90 rounded-xl shadow-xl
       '>
        <p className=' text-center text-4xl font-bold text-green-700 pt-4'>Password Generator</p>
        <div className='flex items-center mt-10 mx-20'>
          <input type="text"
          placeholder='Password here'
          className=' bg-gray-200 h-12 w-full p-4 rounded-l-lg'
          value={password}
          ref={passwordRef}
          readOnly
          
          />
          <button className='bg-blue-500 h-12 w-20 rounded-r-lg'
          onClick={copyToClipboard}>Copy</button>
          
        </div>
        <div className='flex justify-center gap-10 mt-8'>
            <div>
              <input type="range"
               min={6}
               max={200}
               value={length}
               className='cursor-pointer'
               id='lun'
               onChange={(event)=>{setLength(event.target.value)}}/>
               <label htmlFor="lun">Length : {length}</label>
            </div>
            <div className=''>
                <input type="checkbox"
                 id='numb'
                 defaultChecked={numbersAllowed}
                 onChange={()=>{setNumbersAllowed(prev => !prev)}}/>

                 <label htmlFor="numb"
                 className='h-2 w-2 '>Numbers</label>
            </div>
            <div>
              <input type="checkbox" 
              id='char'
              defaultChecked={spcharAllowed}
              onChange={()=>{setSpcharAllowed(prev => !prev)}}/>
              <label htmlFor="char">Special Characters</label>

            </div>
          </div>
      
      </div>
    </>
  )
}

export default App
