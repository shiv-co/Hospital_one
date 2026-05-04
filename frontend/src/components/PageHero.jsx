import { motion } from "framer-motion";

function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.14),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(219,234,254,0.9),transparent_30%)]" />
      <div className="relative max-w-7xl mx-auto px-4 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="section-kicker border-white/80 bg-white/85 shadow-sm">
            {eyebrow}
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-gray-900 lg:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-gray-600 leading-relaxed sm:text-lg">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default PageHero;
