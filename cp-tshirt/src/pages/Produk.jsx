import React from 'react'
import ProdukCard from '../card/ProdukCard'
import daftarProduk from "../data/produk"


const Produk = () => {
  return (
    <section className='pt-32 px-6 max-w-7xl mx-auto mb-20'>
      <h1 className='text-3xl font-bold mb-10 text-center'>All Products</h1>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-10'>
        {daftarProduk.map((item) => (
          <ProdukCard key={item.id} produk={item} />
        ))}
      </div>
    </section>
  )
}

export default Produk
