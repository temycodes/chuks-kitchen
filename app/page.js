import Image from "next/image";
import Link from "next/link";
import rectangle1 from "@/public/Rectangle-1.png";
import mobile from "@/public/MobileRectangle.png";
import Feature from "./_components/Features";

function page() {
  return (
    <section className='flex flex-col min-h-screen lg:flex-row'>
      {/* IMAGE */}
      <div className='relative w-full lg:w-1/2 h-[240px] lg:h-auto'>
        <div className='relative w-full h-[350px] rounded-sm lg:hidden'>
          <Image src={mobile} alt='Food' fill className='object-cover' priority />
        </div>

        <div className='relative hidden w-full h-full lg:block'>
          <Image src={rectangle1} alt='Food' fill className='object-cover' priority />
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className='relative flex flex-col justify-center w-full px-6 py-10 lg:w-1/2 bg-surface lg:px-16'>
        <Link
          href='/login'
          className='absolute px-4 py-2 text-sm border rounded-md top-4 right-6 border-brandBlue text-brandBlue'
        >
          Sign In
        </Link>

        <div className='max-w-md mx-auto space-y-6'>
          <h1 className='text-2xl font-bold lg:text-3xl text-textColor'>Your Authentic Taste of Nigeria</h1>
          <p className='text-xs font-light lg:text-sm text-textColor'>
            Experince homemade flavours delivered fresh to your desk or home. We bring rich culinary heritage of Nigeria
            right to your doorstep.
          </p>

          <div className='flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8'>
            <Feature
              title='Freshly Prepared'
              description='Made daily with authentic ingredients and love.'
              icon='/icons/fork-knife-fill.png'
            />
            <Feature
              title='Support Local'
              description='Empowering local chefs and food culture.'
              icon='/icons/fork-knife-fill.png'
            />
            <Feature
              title='Fast Delivery'
              description='Quick and reliable service to your doorstep.'
              icon='/icons/truck-fill.png'
            />
          </div>

          <Link href='/login' className='block w-full py-3 font-medium text-center text-white rounded-md bg-primary'>
            Start Your Order
          </Link>

          <button className='w-full py-3 border rounded-md border-brandBlue text-brandBlue'>Learn More About Us</button>
        </div>

        <span className='max-w-md py-6 mx-auto text-sm text-black'>
          {" "}
          &copy; {new Date().getFullYear()} Chucks Kitchen
        </span>
      </div>
    </section>
  );
}

export default page;
