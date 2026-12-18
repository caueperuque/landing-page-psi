import { FaWhatsapp } from "react-icons/fa";
import { whatsappLink } from "../../utils/contact";
import {
  HeroActions,
  HeroContentComponent,
  HeroLayoutComponent,
  HeroParagraph,
  PrimaryAction,
  SecondaryAction,
  SignatureWrapper,
} from "./styles";

export const Hero = () => (
  <HeroLayoutComponent>
    <HeroContentComponent>
      <SignatureWrapper>
        <h1>Thais Araujo</h1>
        <hr aria-hidden="true" />
      </SignatureWrapper>
      <HeroParagraph>Psicologia e Psicanálise</HeroParagraph>
      <HeroParagraph as="p" $small>
        Atendimento para adolescentes e adultos · presencial em Presidente
        Prudente e online
      </HeroParagraph>

      <HeroActions>
        <PrimaryAction
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp aria-hidden="true" />
          Agendar uma conversa
        </PrimaryAction>
        <SecondaryAction href="#sessao">Conhecer o trabalho</SecondaryAction>
      </HeroActions>
    </HeroContentComponent>
  </HeroLayoutComponent>
);
