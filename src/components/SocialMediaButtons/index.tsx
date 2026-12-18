import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { INSTAGRAM_URL, whatsappLink } from "../../utils/contact";
import {
  InstagramButtonContainer,
  SocialMediaButtonsLayout,
  WhatsappButtonContainer,
} from "./styles";

export const SocialMediaButtons = () => {
  return (
    <SocialMediaButtonsLayout aria-label="Atalhos de contato">
      <WhatsappButtonContainer
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp"
      >
        <FaWhatsapp aria-hidden="true" />
      </WhatsappButtonContainer>
      <InstagramButtonContainer
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Abrir o Instagram"
      >
        <FaInstagram aria-hidden="true" />
      </InstagramButtonContainer>
    </SocialMediaButtonsLayout>
  );
};
