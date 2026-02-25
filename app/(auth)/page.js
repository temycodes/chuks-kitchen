import Link from "next/link";

function page() {
  return (
    <div className='max-w-md mx-auto space-y-6'>
      <Link
        href='/login'
        className='absolute px-4 py-2 text-sm border rounded-md top-4 right-6 border-brandBlue text-brandBlue'
      >
        Sign In
      </Link>

      <h1 className='text-2xl font-bold lg:text-3xl'>Your Authentic Taste of Nigeria</h1>

      <p className='text-sm text-gray-600'>Experience homemade flavors delivered fresh to your desk or home.</p>

      <Link href='/login' className='block w-full py-3 font-medium text-center text-white rounded-md bg-primary'>
        Start Your Order
      </Link>

      <button className='w-full py-3 border rounded-md border-brandBlue text-brandBlue'>Learn More About Us</button>
    </div>
  );
}

export default page;
