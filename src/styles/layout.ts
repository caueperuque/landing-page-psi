import styled from "styled-components";

/** Largura máxima comum das seções no desktop (antes era 95% da tela, até 1920px). */
export const SectionShell = styled.section`
  position: relative;
  z-index: 2;
  scroll-margin-top: 1.5rem;

  @media (min-width: 720px) {
    display: flex;
    justify-content: center;
    padding: 0 1.5rem;
  }
`;

export const SectionCard = styled.div`
  background: linear-gradient(
    180deg,
    ${(props) => props.theme["beige-300"]} 0%,
    ${(props) => props.theme["beige-400"]} 100%
  );
  width: 100%;
  min-width: 0;
  padding: 2.5rem 1.25rem;

  @media (min-width: 720px) {
    max-width: 1120px;
    background: ${(props) => props.theme["beige-300"]};
    border-radius: 0.25rem;
    padding: 3rem;
  }

  @media (min-width: 1024px) {
    padding: 3.5rem 4rem;
  }
`;

export const SectionTitle = styled.h2`
  font-size: 1.75rem;
  line-height: 1.25;
  font-weight: 600;
  color: ${(props) => props.theme.text};

  @media (min-width: 720px) {
    font-size: 2rem;
  }
`;

export const TitleRule = styled.span`
  display: block;
  height: 2px;
  margin-top: 0.75rem;
  background: ${(props) => props.theme["beige-400"]};
`;

/** Texto corrido: 16px, entrelinha confortável e linha de no máximo ~70 caracteres. */
export const Prose = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 64ch;
  font-size: 1rem;
  line-height: 1.75;

  @media (min-width: 1024px) {
    font-size: 1.0625rem;
  }
`;
