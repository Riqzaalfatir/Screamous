import { Link } from "react-router"


const ProdukCard = ({produk}) => {
  return (
    <Link to={`/produk/${produk.id}`}>
    <div className='relative text-center'>
        {produk.isNew &&(
          <span className='absolute top-3 left-3 bg-green-300 text-xs px-2 py-1'>NEW</span>
        )}
        {produk.soldOut &&(
            <span className='absolute top-3 right-3 bg-gray-400 text-xs px-2 py-1'>Sold Out</span>
        )}
        <div className='aspect-square'>
            <img src={produk.gambar} alt={produk.nama} className='w-full h-full object-contain' />
            <h3 className='mt-3 text-sm'>{produk.nama}</h3>
            <p className='font-semibold'>Rp {produk.harga.toLocaleString("id-ID")}</p>
        </div>
    </div>
    </Link>
  )
}

export default ProdukCard
