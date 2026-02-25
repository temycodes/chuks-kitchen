import ProductCard from "@/app/_components/ProductCard";
import Image from "next/image";

function page() {
  const categories = ["Popular", "Jollof & Entrees", "Swallow & Soups", "Grills & BBQ", "Beverages", "Desserts"];

  const popular = [
    {
      title: "Jollof Rice & Fried Chicken",
      description: "Our signature Jollof rice, served with crispy fried chicken and plantain",
      price: "₦3,500",
      image: "/Jollof.png",
    },
    {
      title: "Eba & Egusi (Goat Meat)",
      description: "Hearty aegusi with tender goat meat, served with soft eba.",
      price: "₦3,500",
      image: "/Eba.png",
    },
    {
      title: "Pounded Yam & Edikang Ikong",
      description: "Local rice with spicy green sauce.",
      price: "₦5,500",
      image: "/TilapiaFish.png",
    },
    {
      title: "Peppered Snail",
      description: "Local rice with spicy green sauce.",
      price: "₦5,500",
      image: "/Snail.png",
    },
    {
      title: "Grilled Tilapia Fish",
      description: "Local rice with spicy green sauce.",
      price: "₦5,500",
      image: "/Jollof&Plantain.png",
    },
    {
      title: "Ofada Rice & Ayamase",
      description: "Local rice with spicy green sauce.",
      price: "₦5,500",
      image: "/Jollof.png",
    },
  ];

  const jollof = [
    {
      title: "Jollof Rice & Fried Chicken",
      description: "Smoky jollof rice served with crispy fried chicken.",
      price: "₦5,500",
      image: "/Jollof&Plantain.png",
    },
    {
      title: "Ofada Rice & Efo Riro",
      description: "Local ofada rice paired with rich spinach stew.",
      price: "₦5,500",
      image: "/Jollof.png",
    },
    {
      title: "Jollof Rice & Grilled Chicken",
      description: "Classic party jollof served with grilled chicken.",
      price: "₦5,500",
      image: "/Jollof.png",
    },
  ];

  const swallow = [
    {
      title: "Amala & Ewedu",
      description: "Soft amala served with fresh ewedu and stew.",
      price: "₦4,500",
      image: "/amala.png",
    },
    {
      title: "Fufu & Egusi Soup",
      description: "Smooth fufu served with rich melon seed soup.",
      price: "₦4,500",
      image: "/fufu.png",
    },
    {
      title: "Pounded Yam & Ogbono Soup",
      description: "Traditional pounded yam with hearty ogbono soup.",
      price: "₦5,500",
      image: "/fufu.png",
    },
  ];

  return (
    <div className=' bg-surface'>
      {/* HERO */}
      <section className='relative h-[250px] lg:h-[350px]'>
        <Image src='/Explore.png' alt='Explore Menu' fill className='object-cover' priority />

        <div className='absolute inset-0 flex flex-col items-start justify-center px-6 text-white bg-black/40 lg:px-16'>
          <h1 className='text-2xl font-bold lg:text-4xl'>Chuks Kitchen</h1>
          <p>Chuks Kitchen Nigerian Home Cooking 4.8(1.2k)</p>
        </div>
      </section>

      {/* CONTENT */}
      {/* MENU CATEGORIES */}
      <section className='py-4 text-textColor'>
        <div className='px-6 lg:px-16'>
          <div className='p-6 bg-white rounded-md'>
            <h2 className='mb-4 text-lg font-semibold text-textColor'>Menu Categories</h2>

            <div className='space-y-1 text-sm'>
              {categories.map((item, index) => (
                <div
                  key={index}
                  className={`
              px-4 py-2 rounded-sm cursor-pointer transition hover:bg-primary/30`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className='px-6 py-10 mx-auto space-y-16 max-w-7xl lg:px-16'>
        {/* POPULAR */}
        <div>
          <div className='flex items-center justify-between mb-6'>
            <h2 className='text-lg font-semibold text-textColor'>Popular</h2>
          </div>

          <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'>
            {popular.map((item, index) => (
              <ProductCard key={index} {...item} />
            ))}
          </div>
          <div className='flex items-center justify-center mt-2 md:hidden'>
            <button className='p-4 text-md text-brandBlue '>View all categories</button>
          </div>
        </div>

        {/* JOLLOF */}
        <div>
          <div className='flex items-center justify-between mb-6'>
            <h2 className='text-lg font-semibold text-textColor'>Jollof Rice & Entrees</h2>
          </div>

          <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'>
            {jollof.map((item, index) => (
              <ProductCard key={index} {...item} />
            ))}
          </div>
          <div className='flex items-center justify-center mt-2 md:hidden'>
            <button className='p-4 text-md text-brandBlue '>View all categories</button>
          </div>
        </div>

        {/* SWALLOW */}
        <div>
          <div className='flex items-center justify-between mb-6'>
            <h2 className='text-lg font-semibold text-textColor'>Swallow & Soups</h2>
          </div>

          <div className='grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3'>
            {swallow.map((item, index) => (
              <ProductCard key={index} {...item} />
            ))}
          </div>
          <div className='flex items-center justify-center mt-2 md:hidden'>
            <button className='p-4 text-md text-brandBlue '>View all categories</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default page;
