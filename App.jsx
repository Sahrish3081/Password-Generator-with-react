import { useState, useCallback , useEffect, useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
//useRef hook for get refernece of password
const passwordRef=useRef(null)
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*()_+"

    for (let i = 0; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed,setPassword])
const copyPasswordOnClipborad=useCallback(()=>{
  passwordRef.current?.select();//when copy then highlight copy text 
  passwordRef.current?.setSelectionRange(0,99);//if you want to copy only first 5 letters
  window.navigator.clipboard.writeText(password);
  
},[ password])
useEffect(()=> {passwordGenerator()
  },
[length, numberAllowed, charAllowed, passwordGenerator])
  return (
<>

  <>
  <div className='w-full max-w-md mx-auto shadow-md  rounded-lg px-4 py-3 my-12 bg-gray-800'>
     <h1 className="text-4xl font-bold text-white text-center my-3"> Password Generator </h1> 
  <div className=' items-center justify-between w-full max-w-md mx-auto h-auto bg-gray-300 p-3 rounded-md'>
      <div className="flex items-center w-full bg-white rounded-full shadow-md px-4 py-2 mb-4 font-bold">
      <input
        type="text"
        value={password}
        className="flex-1 bg-transparent outline-none"
        placeholder="Password"
        readOnly
        ref={passwordRef}
      />
      <button className="px-4 py-1 rounded-full bg-blue-600 text-white"
      onClick={copyPasswordOnClipborad}>
        Copy
      </button>
    </div>
        <div className='flex text-sm gap-x-4'>
           <div className='flex item2-center gap-x-1'> 
            <input type='range'
             min={8} max={50}
              value={length}
               onChange={(e)=>{setLength(e.target.value)}
               } className='cursor-pointer' /> 
               <label className='text-black'>length: {length}</label> 
               </div> 
            <div className='flex item2-center gap-x-1'> 
              <input type='checkbox'
               defaultChecked={numberAllowed}
                id="numberinput"
                 onChange={()=>{setNumberAllowed((prev)=>!prev);}} 
                 className='cursor-pointer' /> 
                 <label className='text-black'>Number: {numberAllowed}</label>
                  </div> 
            <div className='flex item2-center gap-x-1'> 
              <input type='checkbox'
               defaultChecked={charAllowed}
                id="charinput" 
                onChange={()=>{setCharAllowed((prev)=>!prev);}}
                 className='cursor-pointer' /> 
            <label className='text-black'>Character: {charAllowed}</label>
             </div>
              </div>
               </div>
           </div>
               <p className="text-white mt-4">{password}</p> </>

</>
  )
}

export default App