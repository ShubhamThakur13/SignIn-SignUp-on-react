import React from "react";

const SignUp = ({ setupdate }) => {
  return (
    <div className="w-[400px] h-[500px] justify-between bg-[#FDFEFE] border-none rounded-xl p-6 flex flex-col gap-[2rem] shadow">
      <div>
        <h1 className="text-3xl font-bold text-center">Create Account</h1>
        <p className="text-center text-[grey] text-xs">Join us today</p>
      </div>

      <form action="" className="flex flex-col gap-3">
        <div className="name flex flex-col ">
          <label htmlFor="" className="text-m font-semibold">
            Name
          </label>
          <input
            className="border-1 p-3 rounded-xl border-[grey] text-xs"
            type="text"
            placeholder="Shubham Thakur"
          />
        </div>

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

        <button className="bg-black text-white py-2 rounded-xl mt-2"
  
        >
          Go to SignIn
        </button>
      </form>

      <div className="flex gap-1 justify-center text-xs mb-7 cursor-pointer">
        <p>Already have an account?</p><span onClick={() => {
            setupdate(false);
          }} className="font-bold">Sign In</span>
      </div>
    </div>
  );
};

export default SignUp;
