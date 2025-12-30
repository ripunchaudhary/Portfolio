import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const Feedbacks = () => {
  return (
    <div className={`mt-12 bg-black-100 rounded-[20px]`}>
      <div
        className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[150px]`}
      >
        <motion.div variants={textVariant()}>
          <h2 className={styles.sectionHeadText}> </h2>
        </motion.div>
      </div>

      {/* Empty section, testimonials removed */}
      <div className={`-mt-10 pb-10 ${styles.paddingX}`}>
        {/* No testimonials */}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
