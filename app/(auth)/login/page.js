import Link from "next/link";
import { FaGoogle } from "react-icons/fa";
import { FaApple } from "react-icons/fa";

function page() {
  return (
    <div className='max-w-md mx-auto space-y-6'>
      <div className='text-center'>
        <h3 className='italic font-medium text-primary'>Chuks Kitchen</h3>
        <h2 className='mt-2 text-xl font-semibold text-textColor'>Login your Account</h2>
      </div>

      <div className='space-y-4'>
        <input type='text' placeholder='Email or phone number' className='w-full px-4 py-3 border rounded-md' />

        <input type='password' placeholder='Password' className='w-full px-4 py-3 border rounded-md' />

        <div className='text-xs text-right cursor-pointer text-brandBlue'>Forgot Password?</div>

        <button className='w-full py-3 font-medium text-white rounded-md bg-primary'>Continue</button>
      </div>

      <div className='text-sm text-center text-gray-500'>Or continue with</div>

      <div className='space-y-3 text-textColor'>
        <button className='flex items-center justify-center w-full gap-3 py-3 transition bg-white border rounded-md hover:bg-gray-50'>
          <FaGoogle size={20} className='text-primary' />
          <span>Continue with Google</span>
        </button>

        <button className='flex items-center justify-center w-full gap-3 py-3 transition bg-white border rounded-md hover:bg-gray-50'>
          <FaApple size={20} className='text-primary' />
          <span>Continue with Apple</span>
        </button>
      </div>

      <div className='text-sm text-center text-textColor'>
        Don&apos;t have an account?{" "}
        <span className='text-blue-600 cursor-pointer'>
          <Link href='/create'>Create an account</Link>
        </span>
      </div>
    </div>
  );
}

export default page;
