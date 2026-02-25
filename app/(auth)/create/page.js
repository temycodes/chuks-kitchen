import Link from "next/link";

function page() {
  return (
    <div className='max-w-md mx-auto space-y-6'>
      <div className='text-center'>
        <h3 className='italic font-medium text-primary'>Chuks Kitchen</h3>
        <h2 className='mt-2 text-xl font-semibold text-textColor'>Login your Account</h2>
      </div>

      <div className='space-y-4'>
        <input type='text' placeholder='Email' className='w-full px-4 py-3 border rounded-md' />

        <input type='text' placeholder='Phone number' className='w-full px-4 py-3 border rounded-md' />

        <input type='password' placeholder='Password' className='w-full px-4 py-3 border rounded-md' />

        <input type='password' placeholder='Confirm Password' className='w-full px-4 py-3 border rounded-md' />

        <label className='text-textColor py-3 text-sm'>
          <input type='checkbox' className='' /> I agree to{" "}
          <a href='' className='text-brandBlue'>
            Terms & Conditions
          </a>{" "}
          and{" "}
          <a href='' className='text-brandBlue'>
            Privacy Policy
          </a>
        </label>

        <button className='w-full py-3 font-medium text-white rounded-md bg-primary'>Continue</button>
      </div>

      <div className='text-sm text-center text-textColor'>Or continue with</div>

      <div className='space-y-3'>
        <button className='w-full py-3 border rounded-md text-textColor bg-white'>Continue with Google</button>

        <button className='w-full py-3 border rounded-md text-textColor bg-white'>Continue with Apple</button>
      </div>

      <div className='text-sm text-center text-textColor'>
        Already have an account?{" "}
        <span className='text-blue-600 cursor-pointer'>
          <Link href='/login'>Sign in</Link>
        </span>
      </div>
    </div>
  );
}

export default page;
