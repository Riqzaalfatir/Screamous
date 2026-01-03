import {FaQuoteLeft} from 'react-icons/fa'
const TestimoniCard = ({data}) => {
  return (
    <div className='bg-white p-6 rounded-2xl shadow-md'>
      <FaQuoteLeft className='text-gray-200 text-4xl mb-4'></FaQuoteLeft>
      <p className='text-gray-600 mb-6'>{data.pesan}</p>
      <div className='flex items-center gap-3'>
        <img src={data.image} alt="" className='w-10 h-10 rounded-full object-cover' />
      </div>
      <div>
        <h4 className='font-semibold'>{data.nama}</h4>
        <span className='text-sm text-gray-400'></span>
      </div>
    </div>
  )
}

export default TestimoniCard
