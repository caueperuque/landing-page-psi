import styled from "styled-components";
import { SectionCard } from "../../styles/layout";

export const HowCard = styled(SectionCard)`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

export const Steps = styled.ol`
  list-style: none;
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;

  @media (min-width: 900px) {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 2.5rem;
  }
`;

export const Step = styled.div`
  display: grid;
  grid-template-columns: 2.75rem 1fr;
  column-gap: 1rem;
  row-gap: 0.35rem;

  .numero {
    grid-row: span 2;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.75rem;
    height: 2.75rem;
    border-radius: 999px;
    border: 1px solid ${(props) => props.theme["beige-700"]};
    color: ${(props) => props.theme["beige-700"]};
    font-size: 1.1rem;
    font-weight: 600;
  }

  h3 {
    align-self: center;
    font-size: 1.1rem;
    font-weight: 600;
  }

  p {
    grid-column: 2;
    font-size: 1rem;
    line-height: 1.7;
  }

  @media (min-width: 900px) {
    grid-template-columns: 1fr;

    .numero {
      grid-row: auto;
      margin-bottom: 0.5rem;
    }

    p {
      grid-column: 1;
    }
  }
`;

export const StepsCta = styled.a`
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  min-height: 3rem;
  padding: 0.75rem 1.5rem;
  border-radius: 999px;
  background: ${(props) => props.theme["beige-700"]};
  color: ${(props) => props.theme.white};
  font-weight: 500;
  text-decoration: none;
  transition: background-color 0.2s ease;

  svg {
    font-size: 1.25rem;
  }

  &:hover {
    background: ${(props) => props.theme["olive-green-500"]};
  }

  @media (max-width: 599px) {
    align-self: stretch;
    justify-content: center;
  }
`;
