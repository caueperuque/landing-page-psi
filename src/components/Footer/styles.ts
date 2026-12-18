import styled from "styled-components";

export const FooterLayout = styled.footer`
  position: relative;
  z-index: 2;
  background: ${(props) => props.theme["beige-700"]};
  color: ${(props) => props.theme["beige-300"]};
  padding: 3rem 1.25rem calc(7rem + env(safe-area-inset-bottom));

  @media (min-width: 720px) {
    /* espaço embaixo para os botões flutuantes não cobrirem o rodapé */
    padding: 3.5rem 1.5rem 8rem;
  }

  @media (min-width: 1280px) {
    padding-bottom: 3rem;
  }

  a {
    color: inherit;
  }

  :focus-visible {
    outline-color: ${(props) => props.theme["beige-300"]};
  }
`;

export const FooterInner = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  font-size: 0.95rem;
  line-height: 1.6;

  .topo {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.75rem;

    @media (min-width: 720px) {
      grid-template-columns: 1fr auto;
      align-items: center;
      gap: 3rem;
    }
  }

  .identidade {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;

    .nome {
      font-family: "AmsterdamTwo", cursive;
      font-size: 2.75rem;
      line-height: 1.2;
      /* a fonte cursiva tem descendentes longos (o "j"): espaço extra embaixo */
      padding: 0 0 0.75em 0.2em;
      color: ${(props) => props.theme["beige-400"]};
    }
  }

  .contatos {
    list-style: none;
    display: flex;
    flex-direction: column;

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      min-height: 2.75rem;
      text-decoration: none;
      word-break: break-word;

      &:hover {
        text-decoration: underline;
        text-underline-offset: 3px;
      }
    }

    svg {
      flex-shrink: 0;
      width: 1.2rem;
      height: 1.2rem;
    }
  }

  .copy {
    font-size: 0.85rem;
    opacity: 0.85;
  }
`;

export const CrisisNote = styled.p`
  padding: 1rem 1.25rem;
  border: 1px solid ${(props) => props.theme["beige-400"]};
  border-radius: 0.5rem;
  background: rgba(242, 217, 201, 0.08);

  a {
    font-weight: 600;
    text-underline-offset: 3px;
  }
`;

export const Privacy = styled.details`
  border-top: 1px solid rgba(242, 217, 201, 0.3);
  border-bottom: 1px solid rgba(242, 217, 201, 0.3);
  padding: 0.5rem 0;

  summary {
    display: flex;
    align-items: center;
    min-height: 2.75rem;
    cursor: pointer;
    font-weight: 500;
    list-style: none;
    gap: 0.75rem;

    &::-webkit-details-marker {
      display: none;
    }

    &::after {
      content: "+";
      font-size: 1.25rem;
      line-height: 1;
    }
  }

  &[open] summary::after {
    content: "–";
  }

  div {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    padding-top: 0.5rem;
    max-width: 70ch;
    padding-bottom: 1rem;
  }
`;
