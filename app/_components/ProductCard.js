import Image from "next/image";

function ProductCard({ title, description, price, image }) {
  return (
    <div className='relative flex flex-col overflow-hidden bg-white rounded-lg shadow-md text-textColor'>
      <div className='relative h-44'>
        <Image src={image} fill alt={title} className='object-cover' />
      </div>

      <div className='p-4'>
        <h2 className='text-sm font-semibold'>{title}</h2>
        <p className='mt-2 text-xs leading-relaxed'>{description}</p>

        <div className='flex items-center justify-between mx-2 mt-4 mb-2'>
          <span className='mt-2 text-sm text-primary'>{price}</span>
          <button className='px-4 py-2 mt-4 text-sm text-white rounded-md bg-primary'>Add to cart</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
