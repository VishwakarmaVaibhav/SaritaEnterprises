import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const ServicesSection = () => {
  const services = [
    {
      title: "Interior Contractor",
      description: "Expert interior solutions for residential and commercial spaces with exceptional craftsmanship.",
      image: "/Furniture.jpeg",
      alt: "Interior Work",
    },
    {
      title: "Electric & Hardware Store",
      description: "High-quality electrical tools and hardware to meet all your project needs.",
      image: "https://hub.caravea.au/storage/caravans/33EC5081/33EC5081-22157-12.jpg",
      alt: "Hardware Store",
    },
  ]

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  }

  return (
    <section
      id="services"
      className="bg-gradient-to-b from-gray-900 to-gray-800 relative text-white min-h-screen py-20 px-4 md:px-8 overflow-hidden"
    >
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-center mb-16 relative"
      >
        OUR SERVICES
        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-primary mt-2"></span>
      </motion.h1>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="grid gap-10 sm:gap-12 md:grid-cols-2 max-w-6xl mx-auto"
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="bg-gray-800 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
          >
            <div className="relative h-64 overflow-hidden">
              <motion.img
                src={service.image}
                alt={service.alt}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300">
                <span className="text-white text-lg font-semibold">Learn More</span>
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-300 text-base leading-relaxed">{service.description}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default ServicesSection