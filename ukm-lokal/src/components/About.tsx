import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-r from-[#14532d] via-[#1f2937] to-[#14532d]"
    >
      <div className="container max-w-screen-lg mx-auto px-4">
        <motion.div
          className="flex flex-col md:flex-row items-center gap-12 bg-white/70 dark:bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* Gambar */}
          <div className="w-full md:w-2/3 flex justify-center">
            <img
              src="/assets/images/khas2.png"
              alt="Tentang Kami"
              className="rounded-lg shadow-lg w-full h-auto"
            />
          </div>

          {/* Teks */}
          <div className="w-full md:w-1/2 md:text-left">
            <h2 className="text-4xl sm:text-5xl font-bold text-green-700 dark:text-green-400 mb-4 py-2">
              Tentang Kami
            </h2>
            <p className="text-gray-700 dark:text-gray-300 text-lg sm:text-xl leading-relaxed max-w-prose mx-auto md:mx-0 text-left md:text-justify py-1">
              Kami adalah UKM yang berdedikasi untuk menghadirkan kue-kue tradisional dengan rasa otentik,
              bahan-bahan alami, dan kualitas terbaik. Dengan cinta dan resep turun-temurun, kami ingin
              membawa nostalgia cita rasa masa lalu ke meja Anda.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
