import { Link } from "react-router";
import aboutImage from '../assets/about.jpg'
import bestseler1 from '../assets/bestseler1.webp'
import bestseler2 from '../assets/bestseler2.webp'
import bestseler3 from '../assets/bestseler3.webp'
import abou1 from '../assets/abou1.jpg'
import about2 from '../assets/about2.jpg'
import { daftarTestimoni } from "../data/testimoni";
import TestimoniCard from "../card/TestimoniCard";
import { daftarBlog } from "../data/blog";
import BlogCard from "../card/BlogCard";


const Home = () => {
  return (
    <section>

      {/* HERO */}
      <section id="hero" className="hero relative h-screen w-full overflow-hidden">
        <img src="/hero.webp" alt="" className="absolute inset-0 w-full object-cover h-full object-top"/>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto w-full px-6">
            <h1 className="text-white text-3xl md:text-5xl font-bold mb-3">Screamous Is a Statement.</h1>
            <p className="max-w-xl text-slate-300 mb-10">Screamous percaya bahwa pakaian adalah medium untuk menyuarakan identitas. Terlahir dari keresahan, kebebasan, dan budaya jalanan, setiap desain kami dibuat untuk mereka yang berani tampil berbeda, jujur pada diri sendiri, dan tidak takut menunjukkan sikap.</p>
            <div className="flex items-center gap-10">
             <Link className="py-2 px-4 bg-transparent border border-white rounded-lg font-semibold text-white">Selengkapnya</Link>
              <Link className='py-2 px-4 bg-white font-semibold rounded-lg'>Produk Kami</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-32">
            <div>
              <img src={abou1} alt="" className="rounded-lg" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">Von Dutch, Apparel Bikers dari Amerika Buka Flagship Store di Bali</h3>
              <p className="text-slate-700 mb-5">Von Dutch, apparel legendaris asal Amerika Serikat yang kental dengan budaya custom culture resmi membuka flagship store pertamanya di Bali, Minggu (29/9). Di Bali, Von Dutch menempati gerai di Otokafe, Ubud, Gianyar. Von Dutch yang terkenal dengan logo ‘Flying Eye’ sendiri mulai masuk ke Indonesia pada tahun 2017 melalui PT Macroy Busana Sentosa (MBS). Sejak awal kehadirannya, Von Dutch berkomitmen untuk turut serta menjadi bagian dalam pergerakan custom culture di Indonesia.</p>
              <button className="py-2 px-4 bg-black text-white font-semibold rounded-lg">Selengkapnya..</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">Von Dutch, Apparel Bikers dari Amerika Buka Flagship Store di Bali</h3>
              <p className="text-slate-700 mb-5">Von Dutch, apparel legendaris asal Amerika Serikat yang kental dengan budaya custom culture resmi membuka flagship store pertamanya di Bali, Minggu (29/9). Di Bali, Von Dutch menempati gerai di Otokafe, Ubud, Gianyar. Von Dutch yang terkenal dengan logo ‘Flying Eye’ sendiri mulai masuk ke Indonesia pada tahun 2017 melalui PT Macroy Busana Sentosa (MBS). Sejak awal kehadirannya, Von Dutch berkomitmen untuk turut serta menjadi bagian dalam pergerakan custom culture di Indonesia.</p>
              <button className="py-2 px-4 bg-black text-white font-semibold rounded-lg">Selengkapnya..</button>
            </div>
             <div>
              <img src={about2} alt="" className="rounded-lg w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* PRODUK */}
      <section className="about py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 justify-end mb-12">
            <div>
              <h3 className="text-lg text-slate-700 font-semibold">About Our Company</h3>
              <h1 className="text-3xl font-bold">Style yang Berani, Harga yang Bersahabat <span className="block">Tunjukin Gaya Lo!!</span></h1>
            </div>
            <div className="flex items-center gap-10 md:justify-self-end mt-10 mr-10 md:mr-0">
              <div className="text-right">
                <h3 className="text-2xl text-blue-700 font-bold">10k+</h3>
                <h2 className="font-semibold">Pelanggan Setia</h2>
              </div>
              <div className="text-right">
                <h3 className="text-2xl text-blue-700 font-bold">2k+</h3>
                <h2 className="font-semibold">Koleksi Ekslusif</h2>
              </div>
              <div className="text-right">
                <h3 className="text-2xl text-blue-700 font-bold">5+</h3>
                <h2 className="font-semibold">Tahun Pengalaman</h2>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="rounded-2xl overflow-hidden h-full flex items-center justify-center">
              <img src={aboutImage} alt="" className="w-120 object-contain rounded-xl md:mr-20 mr-0 " />
            </div>
            <div className="flex flex-col justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:pr-10 pr-0">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2">Desain Eksklusif</h3>
                <p className="mb-4">Pakaian kami dirancang untuk kamu yang ingin tampil beda setiap hari.</p>
                <button className="text-sm font-semibold text-blue-600">Read More..</button>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-semibold text-lg mb-2">Kualitas Premium</h3>
                <p className="mb-4">Bahan nyaman dan tahan lama, cocok untuk gaya kasual maupun streetwear.</p>
                <button className="text-sm font-semibold text-blue-600">Read More..</button>
              </div>
              </div>
              <div className="md:pr-10 pr-0">
              <div className="bg-white p-6 rounded-2xl shadow-sm mt-10">
                <h3 className="font-semibold text-lg mb-2">Promo Menarik</h3>
                <p className="mb-4">"Diskon spesial dan penawaran eksklusif menunggu untuk koleksi favoritmu."</p>
                <button className="text-sm font-semibold text-blue-600">Read More..</button>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUK */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-between mb-12">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-10">Kami Yakin dengan desain dan bahan berkualitas.</h1>
            </div>
            <div className="text-right">
              <p className="">Dengan Kualitas Ungulan dan desain yang menarik bagi pamakai dan menjadi distro unggulan dikalangan anak Muda terkhusunya di BANDUNG</p>
              <button className="py-2 px-4 rounded-lg border font-semibold  mt-5">Produk Lainnya..</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 items-center justify-between gap-10">
            <div>
              <div className="">
                <img src={bestseler1} alt="" className="rounded-md"/>
              </div>
              <h3 className="m-2 text-xl font-bold">Tracksuit Hanze</h3>
              <h4 className="ml-2 text-lg font-semi-bold">230.000</h4>
            </div>
            <div>
              <div className="">
                <img src={bestseler3} alt="" className="rounded-md"/>
              </div>
              <h3 className="m-2 text-xl font-bold">WindBreaker jacket</h3>
              <h4 className="ml-2 text-lg font-semi-bold">280.000</h4>
            </div>
            <div>
              <div className="">
                <img src={bestseler2} alt="" className="rounded-md"/>
              </div>
              <h3 className="m-2 text-xl font-bold">Urbex Terra</h3>
              <h4 className="ml-2 text-lg font-semi-bold">245.000</h4>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Ungkapan Client</h2>
          <p className="mb-15 text-center">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Corporis, hic! Magni quasi laudantium natus iste?</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {daftarTestimoni.map((item) => (
              <TestimoniCard key={item.id} data={item} />
            ))}
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2  mb-5">
            <div className="">
              <h1 className="text-3xl md:text-4xl font-bold">Article Terbaru Kami</h1>
            </div>
            <div className="flex flex-col justify-center text-right">
              <p className="text-slate-700">Lorem ipsum dolor sit amet consectetur Lorem ipsum dolor sit amet. adipisicing elit. Eaque iste facere perspiciatis?</p>
              <button className="bg-black text-white font-semibold py-2 px-4 rounded-lg mt-5 self-end">Blog lainnya..</button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {daftarBlog.map((item) => (
              <BlogCard key={item.id} id={item.id} data={item} gambar={item.gambar} kategori={item.kategori} judul={item.judul} deskripsi={item.deskripsi}/>
            ))}
          </div>
        </div>
      </section>
    </section>
  )
}

export default Home
