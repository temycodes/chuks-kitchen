import Image from "next/image";
import CategoryCard from "../_components/CategoryCard";
import ProductCard from "../_components/ProductCard";
import PromoBanner from "../_components/PromoBanner";
import SearchBar from "../_components/SearchBar";

function page() {
  const categories = [
    { title: "Jollof Delights", image: "/Jollof.png" },
    { title: "Swallow & Soups", image: "/Swallow.png" },
    { title: "Grills & BBQ", image: "/Suya.png" },
    { title: "Sweet Treats", image: "/Puffpuff.png" },
    { title: "Jollof Delights", image: "/Swallow.png" },
    { title: "Jollof Delights", image: "/Suya.png" },
  ];

  const specials = [
    {
      title: "Spicy Tilapia Pepper Soup",
      description: "A comforting and spicy soup with tender tilapia fish, a tru Nigerian delicacy.",
      price: "₦3,500",
      image: "/Tilapia.png",
    },
    {
      title: "Jollof Rice & Fried Chicken",
      description: "Our signature Jollof rice, cooked to perfection, served with succulent fried chicken",
      price: "₦3,500",
      image: "/Jollof.png",
    },
    {
      title: "Jollof Rice & Fried Chicken",
      description: "Our signature Jollof rice, cooked to perfection, served with succulent fried chicken",
      price: "₦3,500",
      image: "/Jollof.png",
    },
    {
      title: "Jollof Rice & Smoked Chicken",
      description: "Our signature Jollof rice, cooked to perfection, served with succulent smoked chicken",
      price: "₦3,500",
      image: "/Jollof.png",
    },
    {
      title: "Jollof Rice & Fried Chicken",
      description: "Our signature Jollof rice, cooked to perfection, served with succulent fried chicken",
      price: "₦3,500",
      image: "/Jollof&Plantain.png",
    },
    {
      title: "Egusi Soup & Pounded Yam",
      description: "Rich and savory Egusi soup with assorted meats, paired with freshly pounded yam.",
      price: "₦3,500",
      image: "/Egusi.png",
    },
  ];

  return (
    <div className='bg-surface'>
      <section className='relative h-[300px] lg:h-[450px]'>
        <Image src='/home.png' alt='Home Image' fill className='block object-cover' priority={true} />

        <div className='absolute inset-0 flex items-center justify-start px-6 bg-black/40 lg:px-16'>
          <div>
            <h1 className='text-2xl font-bold text-white lg:text-4xl'>The Heart of Nigerian Home Cooking</h1>
            <p className='mt-4 text-lg text-white'>Handcrafted with passion, delivered with care.</p>

            <button className='px-6 py-2 mt-4 text-white transition-colors rounded-lg bg-primary hover:bg-primary/90'>
              discover what&apos;s new
            </button>
          </div>
        </div>
      </section>

      {/* SEARCH BAR */}
      <div className='relative px-6 -mt-6 lg:-mt-10 lg:px-16'>
        <SearchBar />
      </div>

      {/* CATEGORIES */}
      <section className='px-6 mt-12 lg:px-16'>
        <h2 className='mb-8 text-lg font-semibold text-center text-textColor'>Popular Categories</h2>

        <div className='grid grid-cols-1 gap-6 lg:grid-cols-3'>
          {categories.map((cat, index) => (
            <CategoryCard key={index} {...cat} />
          ))}
        </div>
      </section>

      {/* SPECIALS */}
      <section className='px-6 mt-16 lg:px-16'>
        <h2 className='mb-8 text-lg font-semibold text-center text-textColor'>Chef&apos;s Specials</h2>

        <div className='grid grid-cols-1 gap-8 lg:grid-cols-3'>
          {specials.map((item, index) => (
            <ProductCard key={index} {...item} />
          ))}
        </div>
      </section>

      <PromoBanner />
    </div>
  );
}

export default page;
