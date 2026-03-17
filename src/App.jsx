import { useState } from "react";

import SignIn from "./Components/SignIn";
import SignUp from "./Components/SignUp";

const App = () =>{
  let [update, setupdate] = useState(true)
  return(
    <div className="h-screen bg-[#F4F8FA] flex items-center justify-center">

      {update ? <SignUp setupdate = {setupdate}/> : <SignIn setupdate = {setupdate}/>}
    </div>
  )
}

export default App;