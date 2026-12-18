# Revisão de UX/UI — Site Thais Araujo (Psicologia e Psicanálise)

Data: 18/12/2026 · Base: `main` @ 020ce28 · Correções na branch `homologacao`

## Resumo

O site já tinha uma identidade visual bonita e coerente (paleta terrosa, assinatura, foto do consultório). O que mais pesava: o formulário de contato enviava e-mail vazio, a primeira tela não dizia o que fazer, os textos eram pequenos e com pouco contraste, e no desktop as linhas de texto chegavam a ~200 caracteres. A identidade foi mantida; as correções são de uso, leitura e acessibilidade.

| Área | Antes | Depois |
|---|---|---|
| Tarefas e fluxo | Problema | Bom |
| Layout e responsividade | Atenção | Bom |
| Hierarquia visual | Atenção | Bom |
| Interação e resposta | Atenção | Bom |
| Formulários | Problema | Bom |
| Toque e celular | Problema | Bom |
| Acessibilidade | Problema | Bom (sem teste com leitor de tela real) |
| Texto e microcopy | Atenção | Bom |
| Desempenho percebido | Atenção | Atenção (ver "Não verificado") |
| Confiança e acabamento | Atenção | Bom |

## Os 5 mais importantes

1. Formulário enviava e-mail com todos os campos vazios → validação com erro ao lado de cada campo.
2. Primeira tela sem ação → botão "Agendar uma conversa" (WhatsApp com mensagem pronta) e "Conhecer o trabalho".
3. Texto de 13 px em cinza #666 (3,0:1 no fim do gradiente) → 16 px em #4a3a31 (5,7:1 a 8:1).
4. Respostas do FAQ escondidas atrás de uma setinha de 32 px sem nome → cartão inteiro clicável, com "Ver resposta".
5. Desktop com linhas de ~200 caracteres e campos de 76 px em 768 px → largura máxima de 1120 px, texto em até 64ch, formulário em grade.

## Achados

| ID | Onde | O que acontecia | Por que importa | Evidência | Sev. | Esf. | Correção |
|---|---|---|---|---|---|---|---|
| 1 | Contato, todas as larguras | Enviar com campos vazios disparava `api.emailjs.com/.../send` | Thais recebe e-mail em branco; quem errou o e-mail nunca recebe retorno | Teste automatizado: clique em Enviar vazio → requisição ao EmailJS | Alto | P | Zod com mínimo, e-mail válido, telefone com 10–11 dígitos; foco vai ao 1º campo com erro |
| 2 | Contato | Erros do formulário comentados no código; nada aparecia | A pessoa não sabe o que corrigir | `formState: { errors }` comentado | Alto | P | Erro ao lado do campo, `aria-invalid` e `aria-describedby` |
| 3 | Hero, todas | Primeira tela só com nome e "Psicologia e Psicanálise", sem próximo passo | Visitante do Instagram não sabe como agendar | Capturas 390 e 1440 | Alto | P | Subtítulo com público e modalidades + 2 botões |
| 4 | Textos, todas | Corpo em 13 px, cinza #666 sobre bege (4,25:1 no topo, 3,02:1 no fim do gradiente) | Abaixo do AA (4,5:1) e cansativo no celular | Contraste medido | Alto | P | 16–17 px, cor #4a3a31 |
| 5 | Hero | Nome #ab7c55 sobre #6b3a21: 2,55:1; subtítulo ~2,3:1 | Ilegível em sol/tela fraca | Contraste medido | Alto | P | Nome #e3b294 (4,9:1), subtítulo #f2d9c9 |
| 6 | Formulário, celular | Campos com 12,8 px de fonte | iPhone dá zoom na página ao tocar no campo | `getComputedStyle` = 12.8px | Alto | P | 16 px |
| 7 | Formulário | Placeholder em caixa alta como rótulo | Some ao digitar; leitor de tela não anuncia | Código | Alto | P | `label` visível acima de cada campo |
| 8 | FAQ | Só a seta (32×38 px, sem nome acessível) abria a resposta | Alvo pequeno, ninguém percebe que vira | Medida dos alvos | Alto | M | Cartão inteiro é o botão, `aria-expanded`, dica "Ver resposta" |
| 9 | Botões flutuantes, celular | 29×29 px, sem nome; cobriam o texto e o campo "E-mail" na borda esquerda | Toque errado; conteúdo escondido | Captura 390 do formulário | Médio | P | 48 px, `aria-label`, no celular passam para o canto direito; espaço no fim da página |
| 10 | Apresentação | Bolinhas de 8×8 px; 1º tópico sem título | Navegação difícil; 2/3 do conteúdo "escondido" | Medida dos alvos | Médio | M | Abas com nome de cada tópico (44 px), setas "Anterior/Próximo", "1 de 3", setas do teclado |
| 11 | Desktop ≥1024 | Cartões a 95% da tela; linhas com ~200 caracteres | Leitura cansativa; parece celular esticado | Captura 1440 | Médio | M | Largura máxima 1120 px, texto em até 64ch, foto fixa ao lado em "Sobre mim" |
| 12 | Contato, 768 px | Campos com 76 px de largura (três em linha + gap de 10rem) | Impossível ler o que se digita | Medida | Médio | P | Grade: nome na linha toda, e-mail + telefone lado a lado a partir de 600 px |
| 13 | Animações | `whileInView` com `once: false`: conteúdo some e reaparece a cada rolagem; ignora "reduzir movimento" | Distrai; quem pede menos movimento é ignorado | Captura de página inteira saiu vazia | Médio | P | `once: true` + `MotionConfig reducedMotion="user"`; rolagem suave só sem "reduzir movimento" |
| 14 | Foco | `outline: none` nos campos e seletor `:focus` sem `&` (nunca aplicava) | Quem usa teclado não vê onde está | Código | Médio | P | `:focus-visible` global + anel nos campos |
| 15 | Semântica | 3 `h1`, "CONTATO" em `h3`, foto sem `alt` | Leitor de tela e Google leem estrutura errada | DOM | Médio | P | 1 `h1`, seções com `h2`, `alt` na foto, `main`/`header`/`nav` |
| 16 | Aviso de envio | Toast no topo, some em 5 s, sem `aria-live`; dizia "Entraremos em contato" | Pode passar despercebido; texto no plural | Código | Baixo | P | `role=status`, 8 s, botão fechar, "Retorno o seu contato em breve" |
| 17 | `<head>` | Sem descrição nem prévia de compartilhamento; 2 famílias e 18 pesos de fonte carregados (Inconsolata não usada) | Link no WhatsApp/Instagram sem imagem; fonte pesada | `index.html` | Baixo | P | Descrição, Open Graph com imagem 1200×630, só Poppins 300–600 |
| 18 | Fonte da assinatura | TTF de 101 KB | Atrasa o nome na primeira tela | Build | Baixo | P | WOFF2 só com as letras de "Thais Araujo": 5 KB |
| 19 | Texto | Resposta "Você atende online?" sem ponto final; e-mail não era link | Acabamento | Código | Polimento | P | Ponto final; `mailto:` |
| 20 | FAQ | Seção sem título | Cartões soltos na página | Captura | Polimento | P | Título "Dúvidas frequentes" |

## O que está bom e deve ser mantido

- Paleta terrosa, assinatura caligráfica e foto do consultório ao fundo: identidade forte e coerente com a abordagem.
- Textos da Thais bem escritos e com referência bibliográfica.
- Máscara de telefone (agora integrada ao formulário).
- FAQ que "vira" o cartão: mantido, só ficou mais fácil de usar.
- Nenhuma rolagem horizontal de 320 a 1920 px, antes e depois.

## Não verificado

- iPhone/Android de verdade e Safari: testado em Chrome com viewport de celular (320–430 px).
- Leitor de tela real (VoiceOver/TalkBack): conferida só a estrutura (rótulos, `aria-*`, ordem do Tab).
- Envio real pelo EmailJS: o ambiente de teste bloqueia `api.emailjs.com`; testar na homologação.
- Lighthouse/Core Web Vitals: medir na URL de homologação (Google Fonts também bloqueado no teste).
- Prévia do link no WhatsApp: `og:image` está com caminho relativo; quando souber o domínio final, trocar para URL absoluta.

## Pendências sugeridas (não feitas)

- `bg-mobile.jpeg` (265 KB) e `profile.jpeg` (111 KB) podem virar WebP/AVIF com tamanhos responsivos.
- Bundle JS de 483 KB (153 KB gzip): framer-motion + styled-components; aceitável para o site, mas dá para enxugar.
- Chaves do EmailJS estão no código (é o padrão do EmailJS, mas vale ativar a lista de domínios permitidos no painel deles).

## Rodada 2 (18/12/2026)

- Seção "Como começar" (3 passos) entre "Sobre mim" e "Dúvidas frequentes", com chamada para o WhatsApp.
- Chamada "Agendar uma conversa" no fim de "Sobre mim".
- Rodapé com aviso de crise (CVV 188, SAMU 192), CRP, contatos e "Privacidade e uso dos seus dados" (LGPD); o "Saiba mais" do formulário abre esse trecho.
- Dados estruturados (JSON-LD) e robots.txt para a busca local.
- Imagens em WebP: fundo 258 KB → 65 KB; retrato 108 KB → 23 KB no celular / 52 KB no desktop.
- Pendentes com a Thais: endereço/bairro e link do Maps; novas perguntas para o FAQ; validar o texto de privacidade e o de "Como começar".
