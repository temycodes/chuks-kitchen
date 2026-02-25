import rectangle1 from "@/public/Rectangle-1.png";
import Image from "next/image";

function layout({ children }) {
  return (
    <section className='flex flex-col min-h-screen lg:flex-row'>
      <div className='relative w-full h-full lg:w-1/2 lg:h-auto'>
        {/* Desktop image */}
        <div className='relative hidden w-full h-full lg:block'>
          <Image src={rectangle1} alt='Food' fill className='object-cover' priority placeholder='blur' />

          {/* Orange overlay ONLY on auth pages */}
          <div className='absolute inset-0 flex items-center justify-center px-8 text-center text-white bg-primary/80'>
            <div>
              <h2 className='text-3xl font-semibold'>Chuks Kitchen</h2>
              <p className='max-w-xs mx-auto mt-4 text-sm'>
                Your journey to delicious, authentic Nigerian meals starts here.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className='flex items-center justify-center w-full px-6 py-10 lg:w-1/2 bg-surface lg:px-16'>{children}</div>
    </section>
  );
}

export default layout;

{
  /* Mobile image */
}
{
  /* <div className='relative w-full h-full lg:hidden'>
  <Image src='/mobile-hero-placeholder.jpg' alt='Food' fill className='object-cover' priority />
</div>; */
}
