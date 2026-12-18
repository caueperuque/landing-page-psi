import styled from "styled-components";

/*
 * Celular: botões redondos no canto direito, onde o texto (alinhado à esquerda)
 * tem sobra e o polegar alcança. Desktop: mantém as abas no canto esquerdo.
 */
export const SocialMediaButtonsLayout = styled.nav`
  position: fixed;
  z-index: 999;
  right: calc(0.75rem + env(safe-area-inset-right));
  bottom: calc(1rem + env(safe-area-inset-bottom));
  display: flex;
  flex-direction: column;
  gap: 0.6rem;

  @media (min-width: 720px) {
    right: auto;
    left: 0;
  }
`;

const ButtonStyle = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 999px;
  color: ${(props) => props.theme.white};
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.22);
  transition:
    width 0.2s ease,
    filter 0.2s ease;

  svg {
    font-size: 1.6rem;
  }

  &:hover {
    filter: brightness(1.08);
  }

  &:focus-visible {
    outline-offset: 2px;
  }

  @media (min-width: 720px) {
    width: 3.25rem;
    padding-right: 0.25rem;
    border-radius: 0 999px 999px 0;

    &:hover {
      width: 3.75rem;
    }
  }
`;

export const WhatsappButtonContainer = styled(ButtonStyle)`
  background-color: ${(props) => props.theme.whatsapp};
`;

export const InstagramButtonContainer = styled(ButtonStyle)`
  background-color: ${(props) => props.theme.instagram};
`;
