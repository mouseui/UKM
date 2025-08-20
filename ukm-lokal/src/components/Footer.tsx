const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#14532d] via-[#1f2937] to-[#14532d] py-8 md:py-6">
      <div className="container mx-auto px-4 sm:px-10 md:px-20">
        <div className="bg-white/70 dark:bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-6 sm:p-6 md:p-4 text-center">
          <p className="text-gray-700 dark:text-gray-300 text-sm sm:text-base">
            &copy; {new Date().getFullYear()} Made by{" "}
            <span className="font-medium text-green-700 dark:text-green-400">Ditt</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
