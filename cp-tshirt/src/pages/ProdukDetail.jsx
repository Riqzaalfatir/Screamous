import { useParams } from "react-router"
import daftarProduk from "../data/produk"


const ProdukDetail = () => {
    const {id} = useParams()

    const produk = daftarProduk.find(
        item => item.id ===parseInt(id)
    )

    if (!produk) {
        return <p className="p-7">Produk Tidak Ditemukan</p>
    }

  return (
    <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
      <img src={produk.gambar} alt="" className="w-full rounded-xl" />
      <div>

        {produk.isNew && (
            <span className="bg-green-300 text-xs px-3 py-1 inline-block mb-2">NEW</span>
        )}

        {produk.soldOut && (
            <span className="bg-gray-400 text-xs px-2 py-1 inline-block mb-2 ml-2">Soldout</span>
        )}

        <h1 className="text-2xl font-semibold mb-4">{produk.nama}</h1>
        <p className="text-xl font-semibold mb-6">Rp {produk.harga.toLocaleString("id-ID")}</p>
        <button disabled={produk.soldOut} className={`px-6 py-3 text-white rounded ${produk.soldOut ? 'bg-gray-400': 'bg-black'}`}>{produk.soldOut ? 'Habis' : 'Tambah Keranjang'}</button>
      </div>
    </div>
  )
}

export default ProdukDetail
