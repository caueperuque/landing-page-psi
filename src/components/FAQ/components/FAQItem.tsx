import { ReactElement, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { FAQCardComponent } from "../styles";

export interface FAQItemProps {
  id?: string;
  question: string;
  answer: string;
  icon: ReactElement;
}

const contentVariants = {
  hidden: (direction: number) => ({
    x: direction > 0 ? "6%" : "-6%",
    opacity: 0,
  }),
  visible: { x: "0%", opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? "-6%" : "6%",
    opacity: 0,
  }),
};

/**
 * Cartão que vira: a pergunta de um lado e a resposta do outro.
 * O cartão inteiro é o botão (antes só a setinha de 32px era clicável),
 * e a altura acompanha o maior dos dois lados, sem cortar texto.
 */
export const FAQItem = ({ id, question, answer, icon }: FAQItemProps) => {
  const [open, setOpen] = useState(false);
  const direction = open ? 1 : -1;
  const answerId = `${id}-resposta`;

  return (
    <FAQCardComponent
      type="button"
      onClick={() => setOpen((prev) => !prev)}
      aria-expanded={open}
      aria-controls={answerId}
      $open={open}
    >
      {/* Reserva a altura dos dois lados para o cartão não pular ao virar */}
      <span className="faq-sizer" aria-hidden="true">
        <span className="faq-face">
          {icon}
          <span className="faq-question">{question}</span>
        </span>
        <span className="faq-face">
          <span className="faq-answer">{answer}</span>
        </span>
      </span>

      <AnimatePresence initial={false} custom={direction} mode="wait">
        {!open ? (
          <motion.span
            key="question"
            custom={direction}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.22 }}
            className="faq-face faq-live"
          >
            {icon}
            <span className="faq-question">{question}</span>
            <span className="faq-hint">Ver resposta</span>
          </motion.span>
        ) : (
          <motion.span
            key="answer"
            id={answerId}
            custom={direction}
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.22 }}
            className="faq-face faq-live"
          >
            <span className="sr-only">{question}</span>
            <span className="faq-answer">{answer}</span>
            <span className="faq-hint">Voltar à pergunta</span>
          </motion.span>
        )}
      </AnimatePresence>

      <motion.span
        className="faq-chevron"
        aria-hidden="true"
        animate={{ rotate: open ? 180 : 0 }}
        transition={{ duration: 0.22 }}
      >
        <ChevronRightIcon />
      </motion.span>
    </FAQCardComponent>
  );
};
