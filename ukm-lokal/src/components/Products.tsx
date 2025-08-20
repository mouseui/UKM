import { motion } from "framer-motion";

const products = [
  {
    image: '/assets/images/biji.jpg',
    name: 'Candil',
    price: 'Rp 15.000',
    whatsappNumber: '6285283270368',
  },
  {
    image: '/assets/images/klepon.jpg',
    name: 'Klepon',
    price: 'Rp 10.000',
    whatsappNumber: '6285283270368',
  },
  {
    image: '/assets/images/lumpur.jpg',
    name: 'Kue Lumpur',
    price: 'Rp 12.000',
    whatsappNumber: '6285283270368',
  },
  {
    image: '/assets/images/lemes.jpg',
    name: 'Kue Lemet',
    price: 'Rp 10.000',
    whatsappNumber: '6285283270368',
  },
  {
    image: '/assets/images/dadar.jpg',
    name: 'Dadar Gulung',
    price: 'Rp 10.000',
    whatsappNumber: '6285283270368',
  },
  {
    image: '/assets/images/puki.jpg',
    name: 'Kue Pukis',
    price: 'Rp 15.000',
    whatsappNumber: '6285283270368',
  },
  {
    image: '/assets/images/gado-gado.webp',
    name: 'Gado Gado',
    price: 'Rp 12.000',
    whatsappNumber: '6285283270368',
  },
  {
    image: '/assets/images/bugis.jpg',
    name: 'Kue Bugis Ungu',
    price: 'Rp 10.000',
    whatsappNumber: '6285283270368',
  },
];

const Products = () => {
  return (
    <section
      id="products"
      className="py-20 bg-gradient-to-r from-[#14532d] via-[#1f2937] to-[#14532d]"
    >
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold text-green-700 dark:text-green-400 mb-10">
          Produk Kami
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-screen-lg mx-auto py-10">
          {products.map((product, index) => (
            <motion.div
              key={index}
              className="bg-white/70 dark:bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden flex flex-col transition-all duration-300 hover:scale-[1.03]"
              animate={{
                y: [0, -50, 0], // Naik 50px lalu turun
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.5, // Delay supaya gerak berurutan
              }}
            >
              {/* Nested card gambar di dalam card */}
              <div className="m-4 bg-white/80 dark:bg-gray-700 rounded-xl shadow-inner overflow-hidden transition-transform duration-300 hover:scale-[1.02]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover"
                />
              </div>

              {/* Detail produk */}
              <div className="px-4 pb-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-green-700 dark:text-green-400 mb-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-4">{product.price}</p>
                </div>
                <a
                  href={`https://wa.me/${product.whatsappNumber}?text=${encodeURIComponent(`Halo, saya tertarik untuk membeli ${product.name}. Apakah masih tersedia?.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm transition-colors duration-300 shadow"
                >
                  Pesan Sekarang
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
