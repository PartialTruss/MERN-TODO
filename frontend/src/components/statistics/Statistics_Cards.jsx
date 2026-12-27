import { motion } from "motion/react";

const StatisticsCards = ({ bg_color, TasksCount, Task_Status }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`rounded-b-[36px] rounded-tr-3xl h-32 lg:w-11/12 p-5 ${bg_color} text-[#3D405B] font-medium text-lg shadow-md`}
    >
      <h1 className="text-3xl leading-none mb-2">{TasksCount}</h1>
      <p>{Task_Status}</p>
    </motion.div>
  );
};

export default StatisticsCards;
