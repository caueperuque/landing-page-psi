import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import Profile480 from "../../assets/AboutMe/profile-480.webp";
import Profile828 from "../../assets/AboutMe/profile-828.webp";
import { whatsappLink } from "../../utils/contact";
import { fadeInUp, staggerContainer } from "../../utils/animations";
import {
  Prose,
  SectionShell,
  SectionTitle,
  TitleRule,
} from "../../styles/layout";
import { AboutMeCard, AboutMeCta, Credential, ImageComponent } from "./styles";

export const AboutMe = () => {
  return (
    <SectionShell id="sobre" aria-labelledby="sobre-titulo">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        style={{ width: "100%", display: "flex", justifyContent: "center" }}
      >
        <AboutMeCard>
          <motion.div variants={fadeInUp}>
            <ImageComponent>
              <img
                src={Profile828}
                srcSet={`${Profile480} 480w, ${Profile828} 828w`}
                sizes="(min-width: 900px) 300px, 19rem"
                alt="Thais Araujo, psicóloga e psicanalista"
                width={828}
                height={1443}
                loading="lazy"
                decoding="async"
              />
            </ImageComponent>
          </motion.div>
          <motion.div variants={fadeInUp}>
            <header>
              <SectionTitle id="sobre-titulo">Sobre mim</SectionTitle>
              <Credential>Psicóloga · CRP 06/133754</Credential>
              <TitleRule aria-hidden="true" />
            </header>
            <Prose style={{ marginTop: "1.5rem" }}>
              <p>
                Formada em Psicologia pela Unoeste em 2016, atuo na clínica
                desde o meu primeiro ano de formação. Entre 2019 e 2024, para
                além da prática em consultório, trabalhei como psicóloga
                hospitalar em um hospital psiquiátrico público. Essa
                experiência me proporcionou um repertório amplo no
                acompanhamento de pessoas em sofrimento mental grave.
              </p>
              <p>
                Meu trabalho é orientado pela psicanálise, o que diferencia
                minha escuta e minha compreensão sobre os modos de ser e as
                inúmeras possibilidades de expressão do sofrer. Envolvida com
                estudos e grupos de atividades psicanalíticas desde a
                graduação, iniciei em 2020 minha formação como psicanalista pela
                Sociedade Brasileira de Psicanálise de São Paulo (SBPSP),
                instituição onde sigo em constante aperfeiçoamento, ao lado de
                outras organizações filiadas de rigor semelhante.
              </p>
              <p>
                Busco desenvolver minha escuta e minha compreensão acerca da
                mente humana de forma crítica, atenta à realidade
                contemporânea, às diversidades e aos atravessamentos sociais.
                Atualmente, realizo atendimentos individuais para adolescentes e
                adultos, nas modalidades online e presencial, em meu consultório
                em Presidente Prudente.
              </p>
            </Prose>

            <AboutMeCta>
              <p>Se fizer sentido para você, podemos conversar.</p>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp aria-hidden="true" />
                Agendar uma conversa
              </a>
            </AboutMeCta>
          </motion.div>
        </AboutMeCard>
      </motion.div>
    </SectionShell>
  );
};
