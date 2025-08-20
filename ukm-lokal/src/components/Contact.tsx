import { FaWhatsapp, FaInstagram, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-r from-[#14532d] via-[#1f2937] to-[#14532d]"
    >
      <div className="container mx-auto px-4 flex justify-center">
        <motion.div
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "loop",
            ease: "easeInOut",
          }}
          className="bg-white/70 dark:bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 w-full max-w-2xl text-center"
        >
          <h2 className="text-4xl font-bold text-green-700 dark:text-green-400 mb-4">
            Kontak Kami
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-8">
            Hubungi kami untuk pemesanan atau pertanyaan lebih lanjut.
          </p>

          {/* Tombol Sosial Media */}
          <div className="flex justify-center items-center space-x-6 mb-8">
            <motion.a
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              href="https://wa.me/6285283270368"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-14 h-14 bg-green-500  text-white rounded-full shadow-lg transition-all duration-50"
            >
              <FaWhatsapp size={28} />
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              href="https://instagram.com/vishada._"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-14 h-14 bg-gradient-to-br from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white rounded-full shadow-lg transition-all duration-50"
            >
              <FaInstagram size={28} />
            </motion.a>
          </div>

          {/* Alamat */}
          <div className="flex justify-center items-center gap-2 text-gray-700 dark:text-gray-300 mb-6">
            <FaMapMarkerAlt className="text-green-400" />
            <span>Jl. Raya Cileungsi - Jonggol</span>
          </div>

          {/* Google Maps */}
          <div className="flex justify-center">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22551.654139806007!2d106.94506071186632!3d-6.408491788734722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6995d20156e367%3A0x5b7cd089c3c57813!2sSMK%20Bina%20Mandiri%20Multimedia%20Cileungsi!5e1!3m2!1sid!2sid!4v1745895742103!5m2!1sid!2sid"
              width="100%"
              height="250"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-xl shadow-xl border border-gray-200 dark:border-gray-700"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
