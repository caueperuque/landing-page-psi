import { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { fadeInUp, topicTransition } from "../../utils/animations";
import {
  Prose,
  SectionCard,
  SectionShell,
  SectionTitle,
  TitleRule,
} from "../../styles/layout";
import {
  ArrowButton,
  BulletListComponent,
  NavigationComponent,
  ReferenceText,
  TopicComponent,
  TopicPanel,
  TopicTab,
  TopicTabs,
} from "./styles";

interface Topico {
  titulo: string;
  conteudo: ReactNode;
}

const topicos: Topico[] = [
  {
    titulo: "O que é uma análise",
    conteudo: (
      <>
        <p>
          Muito acontece em uma sessão de análise, mas pouco é possível de ser
          transmitido em palavras. Isso ocorre porque a relação construída entre
          analista e paciente é, antes de tudo, uma experiência emocional — um
          trabalho realizado em conjunto e desenvolvido encontro após encontro.
        </p>
        <p>
          Para quem não está familiarizado com o termo, a análise pode ser
          entendida como uma sessão de psicoterapia conduzida, e pensada, a
          partir dos saberes da psicanálise. Em outras palavras, refere-se a um
          modo de trabalho que se baseia na investigação aprofundada do
          inconsciente e de suas formas de expressão. O psicanalista, sustentado
          por sua formação rigorosa, propõe-se a compreender, através da escuta
          de seu paciente, o que o levou à sua queixa atual e o que isso revela
          sobre sua própria história e seu modo de ser.
        </p>
        <p>
          Sintomas como ansiedade excessiva, tristeza profunda ou comportamentos
          repetitivos que geram prejuízo à vida são compreendidos como formas de
          expressão de um sofrimento provocado por situações difíceis —
          vivências que, embora passadas, ainda assombram o presente. Nesse
          processo, psicanalista e paciente buscam, juntos, uma forma de cuidar
          e dar sentido a esse momento.
        </p>
      </>
    ),
  },
  {
    titulo: "Para além do diagnóstico",
    conteudo: (
      <p>
        O trabalho que realizaremos busca construir um sentido para as
        experiências emocionais que vão além de possíveis diagnósticos. Entendo
        que cada pessoa possui um modo de ser próprio, construído desde a
        infância precoce. Ideias, percepções e expectativas familiares se
        entrelaçam na nossa autopercepção e, consequentemente, na nossa história
        individual, produzindo efeitos concretos em como somos e como vemos o
        mundo.
      </p>
    ),
  },
  {
    titulo: "O que acontece nas sessões?",
    conteudo: (
      <>
        <p>
          Durante o atendimento, o paciente é convidado a falar livremente sobre
          o que compõe seus dias, seus momentos importantes e seus afetos. Minha
          escuta busca identificar como o paciente se relaciona com o que lhe
          acontece e com suas angústias, permitindo que, juntos, possamos
          construir um novo sentido para aquilo que o assombra.
        </p>

        <p>
          Um trabalho psicanalítico bem-sucedido oferece ao paciente a
          possibilidade de:
        </p>

        <BulletListComponent>
          <li>
            Fazer escolhas autênticas: decidir o que é melhor para si a partir
            da própria realidade;
          </li>
          <li>
            Desenvolver autonomia: agir a partir do seu desejo, e não apenas
            pelo que "vem de fora";
          </li>
          <li>
            Ampliar a capacidade de pensar: transformar a dor em trabalho
            psíquico e aprendizado.
          </li>
        </BulletListComponent>

        <p>
          O acompanhamento com uma psicóloga/psicanalista nem sempre será
          simples ou agradável — mas o sofrimento também não é. Nenhum
          acontecimento da vida, por si só, oferece um aprendizado; aprender
          exige a capacidade de pensar a experiência com os afetos envolvidos. É
          a partir daí que alcançamos a máxima de uma análise: a liberdade de
          fazer escolhas e decidir por si.
        </p>
      </>
    ),
  },
];

export const Presentation = () => {
  const [topicoAtual, setTopicoAtual] = useState(0);

  const totalTopicos = topicos.length;
  const topico = topicos[topicoAtual];
  const ehPrimeiro = topicoAtual === 0;
  const ehUltimo = topicoAtual === totalTopicos - 1;

  const irPara = (indice: number) => {
    if (indice < 0 || indice > totalTopicos - 1) return;
    setTopicoAtual(indice);
  };

  return (
    <SectionShell id="sessao" aria-labelledby="sessao-titulo">
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        style={{ width: "100%", display: "flex", justifyContent: "center" }}
      >
        <SectionCard>
          <header>
            <SectionTitle id="sessao-titulo">
              A sessão de análise: um trabalho a dois
            </SectionTitle>
            <TitleRule aria-hidden="true" />
          </header>

          <TopicTabs role="tablist" aria-label="Tópicos sobre a análise">
            {topicos.map((t, index) => (
              <TopicTab
                key={t.titulo}
                role="tab"
                id={`topico-tab-${index}`}
                aria-selected={index === topicoAtual}
                aria-controls="topico-painel"
                tabIndex={index === topicoAtual ? 0 : -1}
                $ativo={index === topicoAtual}
                onClick={() => irPara(index)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") irPara(topicoAtual + 1);
                  if (e.key === "ArrowLeft") irPara(topicoAtual - 1);
                }}
              >
                <span className="numero">{String(index + 1).padStart(2, "0")}</span>
                {t.titulo}
              </TopicTab>
            ))}
          </TopicTabs>

          <TopicPanel
            id="topico-painel"
            role="tabpanel"
            aria-labelledby={`topico-tab-${topicoAtual}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={topicoAtual}
                variants={topicTransition}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <TopicComponent>
                  <h3>{topico.titulo}</h3>
                  <Prose>{topico.conteudo}</Prose>
                </TopicComponent>
              </motion.div>
            </AnimatePresence>
          </TopicPanel>

          <NavigationComponent aria-label="Navegação entre tópicos">
            <ArrowButton
              type="button"
              onClick={() => irPara(topicoAtual - 1)}
              disabled={ehPrimeiro}
            >
              <ChevronLeftIcon aria-hidden="true" />
              <span className="rotulo">Anterior</span>
            </ArrowButton>

            <span className="contador" aria-live="polite">
              {topicoAtual + 1} de {totalTopicos}
            </span>

            <ArrowButton
              type="button"
              onClick={() => irPara(topicoAtual + 1)}
              disabled={ehUltimo}
            >
              <span className="rotulo">Próximo</span>
              <ChevronRightIcon aria-hidden="true" />
            </ArrowButton>
          </NavigationComponent>

          <ReferenceText>
            Texto de autoria própria. Referência bibliográfica: "Para que serve
            uma análise? E outros ateliês." Marion Minerbo. Vol. 1. Editora
            Blucher, 2024.
          </ReferenceText>
        </SectionCard>
      </motion.div>
    </SectionShell>
  );
};
