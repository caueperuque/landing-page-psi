import styled, { css } from "styled-components";
// foto do consultório em WebP (258 KB -> ~60 KB); aparece com 12% de opacidade, então a compressão não aparece
import bgMobile from "../../assets/Hero/bg.webp";

export const HeroLayoutComponent = styled.header`
  position: relative;
  width: 100%;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 4rem 1.25rem;
  z-index: 0;
  background-color: ${(props) => props.theme["beige-700"]};

  @media (min-width: 720px) {
    margin-bottom: 4rem;
  }

  /* foto do consultório por cima do marrom, como antes, mas sem cobrir os textos */
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background-image: url(${bgMobile});
    background-size: cover;
    background-position: center;
    opacity: 0.12;
    pointer-events: none;
  }
`;

export const HeroBackgroundImage = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: -2;
  width: 100%;
  height: 100lvh;
  background-image: url(${bgMobile});
  background-size: cover;
  background-position: center;
  opacity: 0.1;
  pointer-events: none;
`;

export const HeroContentComponent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.75rem;
  max-width: 40rem;
`;

export const SignatureWrapper = styled.div`
  position: relative;
  display: inline-block;
  margin-bottom: 0.5rem;

  h1 {
    margin: 0;
    color: ${(props) => props.theme["beige-400"]};
    font-size: 3.25rem;
    line-height: 1.4;
    font-family: "AmsterdamTwo", cursive;
    font-weight: 700;

    @media (min-width: 720px) {
      font-size: 5rem;
    }
  }

  hr {
    position: absolute;
    top: 78%;
    left: 0;
    width: 100%;
    border: none;
    border-top: 1px solid ${(props) => props.theme["beige-400"]};
  }
`;

export const HeroParagraph = styled.p<{ $small?: boolean }>`
  color: ${(props) => props.theme["beige-300"]};
  font-size: 1.125rem;
  font-weight: 300;
  letter-spacing: 0.02em;

  @media (min-width: 720px) {
    font-size: 1.5rem;
  }

  ${(props) =>
    props.$small &&
    css`
      font-size: 0.95rem;
      line-height: 1.6;
      opacity: 0.9;
      max-width: 26rem;

      @media (min-width: 720px) {
        font-size: 1rem;
      }
    `}
`;

export const HeroActions = styled.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  width: 100%;
  max-width: 20rem;
  margin-top: 1.75rem;

  @media (min-width: 720px) {
    flex-direction: row;
    max-width: none;
    width: auto;
  }
`;

const actionBase = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 3rem;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    transform 0.2s ease;

  &:active {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline-color: ${(props) => props.theme["beige-300"]};
  }
`;

export const PrimaryAction = styled.a`
  ${actionBase}
  background: ${(props) => props.theme["beige-300"]};
  color: ${(props) => props.theme["beige-700"]};

  svg {
    font-size: 1.25rem;
  }

  &:hover {
    background: ${(props) => props.theme.white};
  }
`;

export const SecondaryAction = styled.a`
  ${actionBase}
  color: ${(props) => props.theme["beige-300"]};
  border: 1px solid ${(props) => props.theme["beige-400"]};

  &:hover {
    background: rgba(242, 217, 201, 0.12);
  }
`;
