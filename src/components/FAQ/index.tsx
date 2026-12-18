import { motion } from "framer-motion";
import {
  ChatBubbleLeftRightIcon,
  ComputerDesktopIcon,
  QuestionMarkCircleIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";
import { SectionShell, SectionTitle, TitleRule } from "../../styles/layout";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { FAQItem, FAQItemProps } from "./components/FAQItem";
import { FAQHeader, FAQLayoutComponent, FAQWrapper } from "./styles";

const questions: FAQItemProps[] = [
  {
    question: "Como funcionam as sessões?",
    answer:
      "As sessões têm duração de até 50 minutos e a frequência — que pode ser de uma ou mais vezes por semana — é estabelecida de acordo com a necessidade de cada processo. Esse ritmo é conversado durante as entrevistas iniciais, buscando sustentar um espaço de fala e escuta que respeite as possibilidades e tempo de cada paciente.",
    icon: <ChatBubbleLeftRightIcon strokeWidth={0.75} aria-hidden="true" />,
  },
  {
    question: "Você atende online?",
    answer:
      "Sim. Realizo atendimentos em ambas as modalidades: presencialmente, em meu consultório em Presidente Prudente (SP), e online, através de plataformas de vídeo seguras que garantem o sigilo e a qualidade do encontro analítico.",
    icon: <ComputerDesktopIcon strokeWidth={0.75} aria-hidden="true" />,
  },
  {
    question: "Você atende por convênio?",
    answer:
      "Não realizo atendimentos diretos por convênios, apenas na modalidade particular. No entanto, emito recibos e toda a documentação necessária para que você possa solicitar o reembolso junto ao seu plano de saúde, caso ele ofereça essa opção.",
    icon: <QuestionMarkCircleIcon strokeWidth={0.75} aria-hidden="true" />,
  },
  {
    question: "Qual o valor?",
    answer:
      "O valor das sessões, a frequência e a forma de pagamento são definidos em conjunto durante as entrevistas iniciais. Esse primeiro contato é fundamental para avaliarmos a demanda e estabelecermos os combinados que sustentarão o trabalho analítico.",
    icon: <CurrencyDollarIcon strokeWidth={0.75} aria-hidden="true" />,
  },
];

export const FAQ = () => {
  return (
    <SectionShell id="duvidas" aria-labelledby="duvidas-titulo">
      <FAQWrapper>
        <FAQHeader>
          <SectionTitle id="duvidas-titulo">Dúvidas frequentes</SectionTitle>
          <TitleRule aria-hidden="true" />
        </FAQHeader>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <FAQLayoutComponent>
            {questions.map((question, index) => (
              <motion.li key={question.question} variants={fadeInUp}>
                <FAQItem id={`faq-${index}`} {...question} />
              </motion.li>
            ))}
          </FAQLayoutComponent>
        </motion.div>
      </FAQWrapper>
    </SectionShell>
  );
};
