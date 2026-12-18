import { styled } from "styled-components";
import { SectionCard } from "../../styles/layout";

export const AboutMeCard = styled(SectionCard)`
  display: flex;
  flex-direction: column;
  gap: 2rem;

  @media (min-width: 900px) {
    display: grid;
    grid-template-columns: minmax(220px, 300px) 1fr;
    align-items: start;
    gap: 3.5rem;
  }
`;

export const Credential = styled.p`
  margin-top: 0.35rem;
  font-size: 0.95rem;
  color: ${(props) => props.theme["text-muted"]};
`;

export const ImageComponent = styled.div`
  display: flex;
  justify-content: center;

  img {
    width: 100%;
    max-width: 19rem;
    height: auto;
    aspect-ratio: 828 / 1443;
    object-fit: cover;
    border-radius: 0.25rem;
    background: ${(props) => props.theme["beige-400"]};
  }

  @media (min-width: 900px) {
    position: sticky;
    top: 2rem;

    img {
      max-width: none;
    }
  }
`;

export const AboutMeCta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid ${(props) => props.theme["beige-600"]};
  max-width: 64ch;

  p {
    font-size: 1rem;
    font-weight: 500;
  }

  a {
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
  }

  @media (max-width: 599px) {
    a {
      align-self: stretch;
      justify-content: center;
    }
  }
`;
