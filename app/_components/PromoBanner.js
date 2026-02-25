import Image from "next/image";
import Banner from "@/public/Banner.png";

export default function PromoBanner() {
  return (
    <section className='relative mt-20 h-[250px] lg:h-[350px]'>
      <Image src={Banner} alt='Promo' fill className='object-cover' />

      <div className='absolute inset-0 flex items-center px-6 text-white bg-black/50 lg:px-16'>
        <div>
          <h2 className='text-xl font-bold lg:text-3xl'>Introducing Our New Menu Additions!</h2>
          <p className='mt-2 text-sm font-semibold lg:text-base'>
            Explore exciting new dishes, crafted with the freshest <br />
            ingredients and authentic Nigerian flavours. Limited time offer!
          </p>

          <button className='px-6 py-3 mt-6 rounded-md bg-primary'>Discover what&apos;s new</button>
        </div>
      </div>
    </section>
  );
}
