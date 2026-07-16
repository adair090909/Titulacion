import { motion } from 'framer-motion'

function Reveal({ children, className = '', delay = 0, y = 22, ...props }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.55, ease: 'easeOut', delay }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Reveal
