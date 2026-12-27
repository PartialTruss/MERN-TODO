import { motion } from "motion/react";

const Card = ({ id, author, category, quote }) => {
  return (
    <motion.div
      whileHover={{
        y: -4,
        boxShadow: "0px 14px 28px rgba(0, 0, 0, 0.22)",
      }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
      className="papper p-5 bg-white rounded-lg shadow-md overflow-hidden"
      key={id}
    >
      <h2 className="text-lg font-semibold text-[#3D405B] mb-2">{author}</h2>
      <p className="text-[#3D405B]/90 leading-relaxed line-clamp-5">{quote}</p>
    </motion.div>
  );
};

export default Card;
