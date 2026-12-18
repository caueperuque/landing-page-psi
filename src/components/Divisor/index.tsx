import { motion } from "framer-motion";
import { scaleX } from "../../utils/animations";
import { DivisorContainer, DivisorElement } from "./styles";

export const Divisor = () => {
  return (
    <DivisorContainer aria-hidden="true">
      <motion.div
        variants={scaleX}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        style={{ width: "min(1120px, 100% - 2.5rem)", originX: 0.5 }}
      >
        <DivisorElement />
      </motion.div>
    </DivisorContainer>
  );
};
