import styled from "styled-components";

export const FAQWrapper = styled.div`
  width: 100%;
  max-width: 1120px;
  padding: 0 1.25rem;

  @media (min-width: 720px) {
    padding: 0;
  }
`;

export const FAQHeader = styled.header`
  margin-bottom: 2rem;
  max-width: 24rem;

  h2 {
    color: ${(props) => props.theme["beige-700"]};
  }

  span {
    background: ${(props) => props.theme["beige-700"]};
    opacity: 0.5;
  }
`;

export const FAQLayoutComponent = styled.ul`
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  > li {
    display: flex;
  }

  @media (min-width: 720px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: 1200px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

export const FAQCardComponent = styled.button<{ $open: boolean }>`
  position: relative;
  width: 100%;
  display: grid;
  text-align: left;
  border: none;
  border-radius: 0.25rem;
  cursor: pointer;
  padding: 2rem 3.5rem 2rem 1.75rem;
  background-color: ${(props) =>
    props.$open ? props.theme.white : props.theme["olive-green-100"]};
  color: ${(props) => props.theme.text};
  transition:
    background-color 0.3s ease,
    box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 6px 20px rgba(69, 74, 51, 0.12);
  }

  /* os dois lados e o medidor ocupam a mesma célula da grade */
  > .faq-sizer,
  > .faq-live {
    grid-area: 1 / 1;
  }

  .faq-sizer {
    display: grid;
    visibility: hidden;

    > .faq-face {
      grid-area: 1 / 1;
      padding-bottom: 2.25rem; /* espaço da dica "Ver resposta" */
    }
  }

  .faq-face {
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 1.25rem;
  }

  .faq-live {
    justify-content: space-between;
  }

  svg {
    width: 3.5rem;
    height: 3.5rem;
    color: ${(props) => props.theme["olive-green-500"]};
  }

  .faq-question {
    font-size: 1.25rem;
    font-weight: 600;
    line-height: 1.35;
  }

  .faq-answer {
    font-size: 0.98rem;
    line-height: 1.7;
  }

  .faq-hint {
    font-size: 0.85rem;
    font-weight: 500;
    color: ${(props) => props.theme["olive-green-500"]};
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .faq-chevron {
    position: absolute;
    top: 50%;
    right: 1rem;
    margin-top: -1rem;
    width: 2rem;
    height: 2rem;
    display: flex;

    svg {
      width: 2rem;
      height: 2rem;
      stroke-width: 1;
    }
  }
`;
