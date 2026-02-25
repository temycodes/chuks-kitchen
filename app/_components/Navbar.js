import Link from "next/link";

function Navbar() {
  return (
    <nav className='flex items-center justify-between px-6 py-4 shadow-sm lg:px-16 bg-surface lg:justify-between'>
      <h1 className='text-lg font-semibold text-primary'>Chuks Kitchen</h1>

      <Link
        href='/home'
        className='hidden gap-8 text-sm font-semibold text-textColor lg:flex active:text-primary/80 hover:text-primary/80'
      >
        Home
      </Link>
      <Link
        href='/home/explore'
        className='hidden gap-8 text-sm font-semibold lg:flex text-textColor active:text-primary/80 hover:text-primary/80'
      >
        Explore
      </Link>
      <Link
        href='/home/orders'
        className='hidden gap-8 text-sm font-semibold lg:flex text-textColor active:text-primary/80 hover:text-primary/80'
      >
        My Orders
      </Link>
      <Link
        href='/contact'
        className='hidden gap-8 text-sm font-semibold lg:flex text-textColor active:text-primary/80 hover:text-primary/80'
      >
        Account
      </Link>

      <Link href='/login' className='inline-block px-4 py-2 text-sm text-white rounded-md bg-primary'>
        Login
      </Link>
    </nav>
  );
}

export default Navbar;
