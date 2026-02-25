import Image from "next/image";

function Feature({ title, description, icon }) {
  return (
    <div className='flex flex-col items-start min-w-0 space-y-2 lg:flex-1'>
      <Image src={icon} alt={title} width={32} height={32} className='object-contain' />

      <h3 className='text-sm font-semibold text-gray-800'>{title}</h3>

      <p className='text-xs text-gray-500'>{description}</p>
    </div>
  );
}

export default Feature;
