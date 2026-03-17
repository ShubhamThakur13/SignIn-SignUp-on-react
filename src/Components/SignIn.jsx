const SignIn = ({setupdate}) =>{
    return(
        <div className="w-[400px] justify-between bg-[#FDFEFE] border-none rounded-xl p-6 flex flex-col gap-[2rem] shadow">
            <div className="top flex flex-col gap-2 justify-center items-center">
                <h1 className="text-3xl font-bold text-center">Welcome Back</h1>
                <p>Sign in to your account</p>
            </div>

            <form action="" className="flex flex-col gap-3">
                <div className="email flex flex-col ">
          <label htmlFor="" className="text-m font-semibold">
            Email
          </label>
          <input
            className="border-1 p-3 rounded-xl border-[grey] text-xs"
            type="text"
            placeholder="you@gmail.com"
          />
        </div>

        <div className="password flex flex-col ">
          <label htmlFor="" className="text-m font-semibold">
            Password
          </label>
          <input
            className="border-1 p-3 rounded-xl border-[grey] text-xs"
            type="text"
            placeholder="*********"
          />
        </div>

            <button className="bg-black text-white py-2 rounded-xl mt-1">Go to SignUp</button>


            </form>

             <div className="flex gap-1 justify-center text-xs mb-2 cursor-pointer">
        <p>Don't have an account?</p><span onClick={() => {
            setupdate(true);
          }} className="font-bold">Sign Up</span>
      </div>

            </div>
    )
}

export default SignIn;