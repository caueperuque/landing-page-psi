import * as emailjs from "emailjs-com";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { FaInstagram, FaSpinner, FaWhatsapp } from "react-icons/fa";
import { z } from "zod";
import { EnvelopeIcon, MapPinIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { fadeInUp } from "../../utils/animations";
import {
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  whatsappLink,
} from "../../utils/contact";
import { SectionShell, SectionTitle, TitleRule } from "../../styles/layout";
import {
  Button,
  ContactCard,
  ContactIntro,
  DataContactComponent,
  DataContactItem,
  Field,
  FieldError,
  FieldsComponent,
  FormComponent,
  FormNote,
  NotificacaoComponent,
} from "./styles";

const somenteDigitos = (valor: string) => valor.replace(/\D/g, "");

const mailSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome."),
  mail: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .email("Confira o e-mail, como nome@exemplo.com."),
  phone: z
    .string()
    .refine(
      (v) => [10, 11].includes(somenteDigitos(v).length),
      "Informe o telefone com DDD, como (18) 99999-9999.",
    ),
  text: z
    .string()
    .trim()
    .min(10, "Escreva uma mensagem curta, contando como posso ajudar."),
});

type MailForm = z.infer<typeof mailSchema>;

const aplicarMascaraTelefone = (valor: string) => {
  const numeros = somenteDigitos(valor).slice(0, 11);
  if (!numeros) return "";
  if (numeros.length <= 2) return `(${numeros}`;
  if (numeros.length <= 6) return `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
  if (numeros.length <= 10)
    return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 6)}-${numeros.slice(6)}`;
  return `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
};

type Notificacao = { tipo: "sucesso" | "erro"; mensagem: string } | null;

export const Contact = () => {
  const [notificacao, setNotificacao] = useState<Notificacao>(null);

  const {
    register,
    handleSubmit,
    reset,
    setFocus,
    formState: { errors, isSubmitting },
  } = useForm<MailForm>({
    resolver: zodResolver(mailSchema),
    mode: "onTouched",
    shouldFocusError: false,
    defaultValues: { name: "", mail: "", phone: "", text: "" },
  });

  useEffect(() => {
    if (!notificacao) return;
    const t = setTimeout(() => setNotificacao(null), 8000);
    return () => clearTimeout(t);
  }, [notificacao]);

  const onSubmit = async (data: MailForm) => {
    setNotificacao(null);
    try {
      await emailjs.send(
        "service_yod2jvh",
        "template_a1y7c03",
        {
          name: data.name,
          email: data.mail,
          phone: data.phone,
          time: new Date().toLocaleString("pt-BR", {
            timeZone: "America/Sao_Paulo",
          }),
          text: data.text,
        },
        "a8oZ6v9cQubnxrWFh",
      );
      setNotificacao({
        tipo: "sucesso",
        mensagem: "Mensagem enviada! Retorno o seu contato em breve.",
      });
      reset();
    } catch (error) {
      console.error("Erro ao enviar e-mail:", error);
      setNotificacao({
        tipo: "erro",
        mensagem:
          "Não foi possível enviar agora. Sua mensagem continua no formulário: tente de novo ou fale comigo pelo WhatsApp.",
      });
    }
  };

  // leva o foco ao primeiro campo com erro, na ordem em que aparecem na tela
  const onInvalid = (erros: Partial<Record<keyof MailForm, unknown>>) => {
    const ordem: (keyof MailForm)[] = ["name", "mail", "phone", "text"];
    const primeiro = ordem.find((campo) => erros[campo]);
    if (primeiro) setFocus(primeiro);
  };

  const phoneField = register("phone");

  return (
    <SectionShell id="contato" aria-labelledby="contato-titulo">
      <div role="status" aria-live="polite">
        {notificacao && (
          <NotificacaoComponent $tipo={notificacao.tipo}>
            {notificacao.mensagem}
            <button
              type="button"
              onClick={() => setNotificacao(null)}
              aria-label="Fechar aviso"
            >
              ×
            </button>
          </NotificacaoComponent>
        )}
      </div>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        style={{ width: "100%", display: "flex", justifyContent: "center" }}
      >
        <ContactCard>
          <ContactIntro>
            <header>
              <SectionTitle id="contato-titulo">Contato</SectionTitle>
              <TitleRule aria-hidden="true" />
            </header>
            <p>
              Para agendar uma conversa inicial, chame no WhatsApp ou deixe uma
              mensagem no formulário.
            </p>

            <DataContactComponent>
              <DataContactItem>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaWhatsapp aria-hidden="true" />
                  <span>
                    {WHATSAPP_DISPLAY}
                    <span className="sr-only"> (abre o WhatsApp)</span>
                  </span>
                </a>
              </DataContactItem>
              <DataContactItem>
                <a href={`mailto:${EMAIL}`}>
                  <EnvelopeIcon aria-hidden="true" />
                  <span>{EMAIL}</span>
                </a>
              </DataContactItem>
              <DataContactItem>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                  <FaInstagram aria-hidden="true" />
                  <span>{INSTAGRAM_HANDLE}</span>
                </a>
              </DataContactItem>
              <DataContactItem>
                <span className="static">
                  <MapPinIcon aria-hidden="true" />
                  <span>Presidente Prudente (SP) e online</span>
                </span>
              </DataContactItem>
            </DataContactComponent>
          </ContactIntro>

          <FormComponent onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
            <FieldsComponent>
              <Field>
                <label htmlFor="contato-nome">Nome</label>
                <input
                  id="contato-nome"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "erro-nome" : undefined}
                  {...register("name")}
                />
                {errors.name && (
                  <FieldError id="erro-nome">{errors.name.message}</FieldError>
                )}
              </Field>

              <Field>
                <label htmlFor="contato-email">E-mail</label>
                <input
                  id="contato-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  aria-invalid={!!errors.mail}
                  aria-describedby={errors.mail ? "erro-email" : undefined}
                  {...register("mail")}
                />
                {errors.mail && (
                  <FieldError id="erro-email">{errors.mail.message}</FieldError>
                )}
              </Field>

              <Field>
                <label htmlFor="contato-telefone">Telefone ou WhatsApp</label>
                <input
                  id="contato-telefone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel-national"
                  placeholder="(18) 99999-9999"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "erro-telefone" : undefined}
                  {...phoneField}
                  onChange={(e) => {
                    e.target.value = aplicarMascaraTelefone(e.target.value);
                    phoneField.onChange(e);
                  }}
                />
                {errors.phone && (
                  <FieldError id="erro-telefone">
                    {errors.phone.message}
                  </FieldError>
                )}
              </Field>
            </FieldsComponent>

            <Field>
              <label htmlFor="contato-mensagem">Mensagem</label>
              <textarea
                id="contato-mensagem"
                rows={6}
                aria-invalid={!!errors.text}
                aria-describedby={errors.text ? "erro-mensagem" : undefined}
                {...register("text")}
              />
              {errors.text && (
                <FieldError id="erro-mensagem">{errors.text.message}</FieldError>
              )}
            </Field>

            <FormNote>
              Seus dados são usados só para responder a este contato.{" "}
              <a
                href="#privacidade"
                onClick={() => {
                  const d = document.getElementById("privacidade");
                  if (d instanceof HTMLDetailsElement) d.open = true;
                }}
              >
                Saiba mais
              </a>
            </FormNote>

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <FaSpinner className="spinner" aria-hidden="true" />
                  Enviando…
                </>
              ) : (
                "Enviar mensagem"
              )}
            </Button>
          </FormComponent>
        </ContactCard>
      </motion.div>
    </SectionShell>
  );
};
