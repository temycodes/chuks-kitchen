import Image from "next/image";

function CategoryCard({ title, image }) {
  return (
    <div className='overflow-hidden bg-white rounded-lg shadow-sm'>
      <div className='relative h-44'>
        <Image src={image} alt={title} fill className='object-cover' />
      </div>
      <div className='p-4 text-sm font-bold text-center text-textColor'>{title}</div>
    </div>
  );
}

export default CategoryCard;
