import { useParams } from "react-router"
import { daftarBlog } from "../data/blog"

const ArticleDetail = () => {
    const {id} = useParams()

    const artikel = daftarBlog.find(
        item => item.id === parseInt(id)
    )

    if (!artikel) {
        return <p className="p-6">Artikel Tidak Ditemukan</p>
    }
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <img src={artikel.gambar} alt="" className="rounded-xl mb-6" />
      <p className="text-sm text-gray-400 mb-2">{artikel.kategori}</p>
      <h1 className="text-3xl font-bold mb-4">{artikel.judul}</h1>
      <p className="text-gray-700 leading-relaxed">{artikel.isi}</p>
    </div>
  )
}

export default ArticleDetail
