import { Link } from "react-router"

const BlogCard = ({id, gambar, kategori, judul, deskripsi}) => {
  return (
    <Link to={`blog/${id}`}>
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition">
      <img src={gambar} alt="" className="h-52 w-full object-cover rounded-t-2xl" />
      <div className="p-5">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">{kategori}</p>
        <h3 className="font-semibold text-lg leading-snug mb-2">{judul}</h3>
        <p className="text-sm text-gray-500">{deskripsi}</p>
      </div>
    </div>
    </Link>
  )
}

export default BlogCard
