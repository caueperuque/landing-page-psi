import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { EnvelopeIcon } from "@heroicons/react/24/outline";
import {
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "../../utils/contact";
import { CrisisNote, FooterInner, FooterLayout, Privacy } from "./styles";

export const Footer = () => (
  <FooterLayout>
    <FooterInner>
      <div className="topo">
        <div className="identidade">
          <p className="nome">Thais Araujo</p>
          <p>Psicologia e Psicanálise · CRP 06/133754</p>
          <p>Presidente Prudente (SP) e online</p>
        </div>

        <ul className="contatos" aria-label="Contatos">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> {WHATSAPP_DISPLAY}
            </a>
          </li>
          <li>
            <a href={`mailto:${EMAIL}`}>
              <EnvelopeIcon aria-hidden="true" /> {EMAIL}
            </a>
          </li>
          <li>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              <FaInstagram aria-hidden="true" /> {INSTAGRAM_HANDLE}
            </a>
          </li>
        </ul>
      </div>

      <Privacy id="privacidade">
        <summary>Privacidade e uso dos seus dados</summary>
        <div>
          <p>
            O formulário de contato pede nome, e-mail, telefone e uma mensagem.
            Esses dados são usados apenas para responder ao seu contato e chegam
            a mim por e-mail, por meio do serviço EmailJS.
          </p>
          <p>
            Eles não são vendidos, compartilhados com terceiros nem usados para
            envio de propaganda. Você pode pedir a exclusão das suas informações
            a qualquer momento pelo e-mail {EMAIL}.
          </p>
          <p>
            Este site não usa cookies de rastreamento. Ao clicar no WhatsApp ou
            no Instagram, você passa a usar esses aplicativos, que têm políticas
            de privacidade próprias.
          </p>
        </div>
      </Privacy>

      <CrisisNote role="note" aria-label="Em caso de crise">
        <strong>
          Em situação de crise ou risco, não espere o retorno por aqui.
        </strong>{" "}
        Ligue <a href="tel:188">188</a> (CVV, 24 horas, ligação gratuita),{" "}
        <a href="tel:192">192</a> (SAMU) ou procure o pronto-socorro mais
        próximo.
      </CrisisNote>

      <p className="copy">© {new Date().getFullYear()} Thais Araujo</p>
    </FooterInner>
  </FooterLayout>
);
