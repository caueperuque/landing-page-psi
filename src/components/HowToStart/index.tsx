import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import { whatsappLink } from "../../utils/contact";
import { SectionShell, SectionTitle, TitleRule } from "../../styles/layout";
import { HowCard, Step, Steps, StepsCta } from "./styles";

const passos = [
  {
    titulo: "Você entra em contato",
    texto:
      "Pelo WhatsApp ou pelo formulário. Não é preciso explicar tudo de uma vez: algumas linhas sobre o que te trouxe até aqui já bastam.",
  },
  {
    titulo: "Entrevistas iniciais",
    texto:
      "Nos primeiros encontros conversamos sobre o que você está vivendo e avaliamos juntos a demanda, no presencial ou online.",
  },
  {
    titulo: "Combinamos o trabalho",
    texto:
      "Frequência, horários, valor e forma de pagamento são definidos em conjunto, respeitando as possibilidades e o tempo de cada pessoa.",
  },
];

export const HowToStart = () => (
  <SectionShell id="como-comecar" aria-labelledby="como-comecar-titulo">
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      style={{ width: "100%", display: "flex", justifyContent: "center" }}
    >
      <HowCard>
        <header>
          <SectionTitle id="como-comecar-titulo">Como começar</SectionTitle>
          <TitleRule aria-hidden="true" />
        </header>

        <Steps>
          {passos.map((passo, i) => (
            <motion.li key={passo.titulo} variants={fadeInUp}>
              <Step>
                <span className="numero" aria-hidden="true">
                  {i + 1}
                </span>
                <h3>{passo.titulo}</h3>
                <p>{passo.texto}</p>
              </Step>
            </motion.li>
          ))}
        </Steps>

        <StepsCta
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp aria-hidden="true" />
          Dar o primeiro passo pelo WhatsApp
        </StepsCta>
      </HowCard>
    </motion.div>
  </SectionShell>
);
