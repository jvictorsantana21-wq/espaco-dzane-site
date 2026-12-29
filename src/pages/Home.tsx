/**
 * Design: Sistema de referência aplicado ao Espaço Dzane.
 * Princípios deste arquivo: superfícies glass, escala Inter/Manrope, cartões arredondados,
 * sombras suaves, motion acessível e paleta extraída do cartão do ateliê.
 */
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Ruler,
  Scissors,
  Shirt,
  Sparkles,
  Star,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "5521990289491";

function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

const services = [
  {
    title: "Ajustes de caimento e barras",
    description:
      "Barra de calça e barra original de jeans, ajuste de cintura, mangas, laterais e vestidos de festa para a roupa vestir melhor.",
    cta: "Orçar ajustes e barras",
    message: "Olá, gostaria de orçamento para ajuste de caimento ou barra de roupa no Espaço Dzane.",
    icon: Ruler,
  },
  {
    title: "Consertos e recuperação",
    description:
      "Troca de zíper, botões, conserto de rasgos, forros e reparos que devolvem vida às suas peças favoritas.",
    cta: "Orçar conserto ou zíper",
    message: "Olá, gostaria de orçamento para conserto de roupa ou troca de zíper no Espaço Dzane.",
    icon: Scissors,
  },
  {
    title: "Transformações",
    description:
      "Mudanças e customizações para atualizar uma roupa que ainda tem história para vestir.",
    cta: "Falar sobre transformação",
    message: "Olá, gostaria de falar sobre a transformação de uma peça de roupa no Espaço Dzane.",
    icon: Sparkles,
  },
  {
    title: "Peças do dia a dia e uniformes",
    description:
      "Jeans, vestidos, camisas, saias, uniformes escolares ou profissionais com acabamento cuidadoso.",
    cta: "Orçar peças do dia a dia",
    message: "Olá, gostaria de orçamento para ajustar peças do dia a dia ou uniformes no Espaço Dzane.",
    icon: Shirt,
  },
];

const steps = [
  [
    "Você manda uma foto",
    "Conta pelo WhatsApp o que quer ajustar, consertar ou transformar — seja barra, zíper ou caimento.",
  ],
  [
    "Combinamos a entrega ou prova",
    "Você pode trazer ao ateliê ou enviar por Uber Moto / motoboy. Quando precisar de prova ou análise de tecido, combinamos tudo.",
  ],
  [
    "Sua peça volta para a rotina",
    "O prazo e a retirada (no local ou por Uber Moto) são confirmados conforme o serviço escolhido.",
  ],
];

const reviews = [
  {
    initials: "TD",
    name: "Tiago Del Pieiro",
    text: "Entreguei via moto Uber e a mesma fez um excelente trabalho.",
  },
  {
    initials: "FC",
    name: "Felipe Canuto",
    text: "Ótima profissional e entrega no prazo. Super indico, atendimento excepcional.",
  },
  {
    initials: "RS",
    name: "Raquel Silva",
    text: "Minha experiência foi ótima, o ajuste da minha calça ficou top.",
  },
];

const faqs = [
  {
    question: "Onde fica o ateliê Espaço Dzane em Campo Grande?",
    answer:
      "O Espaço Dzane fica na Rua João Gualberto Braga, 96, Campo Grande, Rio de Janeiro - RJ, CEP 23092-520. Você também pode combinar envio e retirada por Uber Moto ou motoboy.",
  },
  {
    question: "Qual é o horário de funcionamento?",
    answer:
      "O ateliê atende de segunda a sexta-feira, das 10h às 19h. Antes de vir ou enviar sua peça, mande uma mensagem no WhatsApp (21) 99028-9491 para alinharmos o atendimento.",
  },
  {
    question: "Vocês aceitam entrega e retirada por Uber Moto ou motoboy?",
    answer:
      "Sim. Aceitamos envio e retirada por Uber Moto ou motoboy, combinando previamente o horário e os detalhes do ajuste pelo WhatsApp.",
  },
  {
    question: "Quais ajustes e consertos de roupa vocês fazem?",
    answer:
      "Fazemos barras de calça e barra original de jeans, ajuste de cintura, mangas, laterais e vestidos de festa, troca de zíper, botões, conserto de rasgos e forros, transformações e ajustes em uniformes e peças do dia a dia.",
  },
  {
    question: "Como funciona o orçamento e precisa agendar?",
    answer:
      "Basta enviar uma foto da peça pelo WhatsApp (21) 99028-9491 explicando o que você precisa ajustar ou consertar. Quando a peça exigir prova ou análise de tecido, combinamos o melhor horário.",
  },
  {
    question: "Qual é o prazo de entrega dos serviços?",
    answer:
      "O prazo varia conforme o tipo de ajuste e a agenda do ateliê, e é sempre confirmado pelo WhatsApp antes de iniciar o serviço.",
  },
];

const navLinks = [
  { href: "#servicos", label: "Serviços" },
  { href: "#atelie", label: "O ateliê" },
  { href: "#rosane", label: "A Rosane" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#perguntas", label: "Dúvidas" },
  { href: "#contato", label: "Contato" },
];

const contactLinks = {
  whatsapp: whatsappLink("Olá, gostaria de falar sobre um ajuste de roupa no Espaço Dzane."),
  phone: "tel:+5521990289491",
  address:
    "https://www.google.com/maps/dir/?api=1&destination=Rua%20Joao%20Gualberto%20Braga%2096%2C%20Campo%20Grande%2C%20Rio%20de%20Janeiro%2C%20RJ%2C%2023092-520",
  googleProfile: "https://share.google/EA4DdBaIHuWM9v3FQ",
  googleReview:
    "https://www.google.com/search?kgmid=/g/11wr68cn2x&q=Espa%C3%A7o+Dzane#lrd=0x9be1593f26a339:0xc43f72f93c501a64,3,,,,",
  instagramAtelier: "https://www.instagram.com/espacodzane/",
  instagramRose: "https://www.instagram.com/rosesrocha10/",
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="home-shell">
      <a href="#inicio" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <header className="ds-nav">
        <div className="ds-container ds-nav__inner">
          <a href="#inicio" className="brand-lockup" aria-label="Ir para o início do Espaço Dzane">
            <img
              className="brand-logo"
              src="/assets/espaco-dzane-logo-oficial-trim.png"
              alt="Espaço Dzane — Ateliê de Costura em Campo Grande, RJ"
              width={314}
              height={149}
              decoding="async"
            />
          </a>

          <nav className="ds-nav__links" aria-label="Navegação principal">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="ds-nav__actions">
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-contact"
              aria-label="Falar com Espaço Dzane no WhatsApp"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              <span>Falar no WhatsApp</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              className="mobile-menu-button"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Navegação móvel">
            <div className="ds-container mobile-nav__inner">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main id="inicio">
        <section className="ds-container hero-wrap">
          <div className="hero-card">
            <img
              src="/assets/espaco-dzane-hero-atelie-real.jpeg"
              alt="Ateliê de costura Espaço Dzane em Campo Grande, RJ, com máquinas de costura e carretéis coloridos"
              className="hero-card__image"
              width={1600}
              height={720}
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-card__wash" aria-hidden="true" />
            <div className="hero-card__stitch" aria-hidden="true" />

            <div className="hero-card__content">
              <a
                href={contactLinks.address}
                target="_blank"
                rel="noopener noreferrer"
                className="status-pill"
              >
                <MapPin className="size-3.5" aria-hidden="true" /> Campo Grande · Zona Oeste do Rio
              </a>

              <h1 className="animate-hero-rise">
                <span className="hero-eyebrow">Ateliê de costura e ajustes em Campo Grande, RJ</span>
                Sua roupa merece <em>cuidado</em> até no caimento.
              </h1>

              <p className="hero-card__copy">
                Ajustes, barras, troca de zíper, consertos e transformações com cuidado artesanal.
                Atendimento no ateliê ou envio por Uber Moto.
              </p>

              <div className="hero-actions">
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ds-button ds-button--whatsapp"
                >
                  <MessageCircle className="size-5" aria-hidden="true" /> Pedir orçamento{" "}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
                <a href="#servicos" className="ds-button ds-button--glass">
                  Ver serviços <ChevronRight className="size-4" aria-hidden="true" />
                </a>
              </div>

              <p className="hero-signature">
                <span className="hero-signature__loop" aria-hidden="true">
                  D
                </span>{" "}
                5,0 no Google (89 avaliações) · feito com capricho, ponto por ponto.
              </p>
            </div>

            <a
              href={contactLinks.address}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-location"
            >
              <span className="hero-location__dot" aria-hidden="true" />
              <p>
                <strong>Rua João Gualberto Braga, 96</strong>
                <br />
                Campo Grande, RJ · CEP 23092-520
                <br />
                Seg a sex, das 10h às 19h · Ver rota.
              </p>
            </a>
            <p className="hero-caption">Espaço Dzane · ateliê em Campo Grande, RJ</p>
          </div>
        </section>

        <section id="servicos" className="section-block">
          <div className="ds-container">
            <div className="section-intro">
              <div>
                <p className="ds-kicker">Serviços em Campo Grande, RJ</p>
                <h2>
                  Costura, ajustes e consertos para a roupa parecer <em>sua</em> de novo.
                </h2>
              </div>
              <p>
                Mande uma foto da peça, conte o que está incomodando e a Rosane orienta sobre o
                melhor caminho. O orçamento final é combinado pelo WhatsApp conforme o ajuste.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.title}>
                    <span className="service-card__stitch" aria-hidden="true" />
                    <span className="service-card__ticket">ficha 0{index + 1}</span>
                    <span className="service-card__measure" aria-hidden="true">
                      0 1 2 3 4
                    </span>
                    <span className="service-card__icon">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span className="service-card__number" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <a
                      href={whatsappLink(service.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="service-card__link"
                    >
                      {service.cta} <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-block section-block--paper">
          <div className="ds-container process-card">
            <div className="process-card__intro">
              <span className="process-card__ticket">caderno de medidas</span>
              <p className="ds-kicker">Como funciona</p>
              <h2>
                Resolver uma peça pode ser <em>simples.</em>
              </h2>
              <p>
                Sem enrolação: você envia a foto, combinamos se vai trazer ao ateliê ou mandar por
                Uber Moto / motoboy e dizemos o próximo passo.
              </p>
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-button ds-button--whatsapp"
              >
                Me mandar uma foto <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="process-list">
              {steps.map(([title, description], index) => (
                <article key={title} className="process-item">
                  <span aria-hidden="true">{index + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                  <Check className="size-5" aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="atelie" className="section-block">
          <div className="ds-container atelier-grid">
            <div className="atelier-photo-card">
              <img
                src="/assets/espaco-dzane-atelie-rosane.jpeg"
                alt="Rosane Rocha no interior do ateliê Espaço Dzane, em Campo Grande, Rio de Janeiro"
                className="atelier-photo-card__image--real"
                width={1600}
                height={720}
                loading="lazy"
                decoding="async"
              />
              <span>Espaço Dzane · Campo Grande</span>
              <span className="atelier-photo-card__tag">caderno do ateliê</span>
            </div>
            <div className="atelier-copy">
              <p className="ds-kicker">O ateliê</p>
              <h2>Ateliê em Campo Grande onde cada peça é olhada com atenção.</h2>
              <p>
                É aqui que a Rosane recebe cada peça, conversa sobre o que você precisa e cuida dos
                detalhes para a roupa voltar a vestir bem na sua rotina — com opção de entrega e
                retirada por Uber Moto ou motoboy.
              </p>
              <div className="atelier-meta">
                <span>
                  <Clock className="size-4" aria-hidden="true" /> Segunda a sexta, das 10h às 19h
                </span>
                <span>
                  <Bike className="size-4" aria-hidden="true" /> Aceita Uber Moto / motoboy
                </span>
              </div>
              <div className="atelier-note">
                <span aria-hidden="true">✦</span>
                <p>
                  <strong>Feito para durar.</strong>
                  <br />
                  Ajustar é aproveitar melhor o que você já escolheu vestir.
                </p>
              </div>
              <a
                href={contactLinks.address}
                target="_blank"
                rel="noopener noreferrer"
                className="atelier-address"
              >
                Rua João Gualberto Braga, 96 · CEP 23092-520 · Campo Grande, RJ{" "}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="rosane" className="rosane-section">
          <div className="ds-container rosane-card">
            <div className="rosane-photo-slot">
              <img
                src="/assets/espaco-dzane-rosane-rocha.jpeg"
                alt="Rosane Rocha, costureira responsável pelo ateliê Espaço Dzane em Campo Grande, RJ"
                className="rosane-photo-slot__image"
                width={720}
                height={1600}
                loading="lazy"
                decoding="async"
              />
              <span className="rosane-photo-slot__tag">quem cuida da sua peça</span>
            </div>
            <div className="rosane-copy">
              <p className="ds-kicker">Por trás do Espaço Dzane</p>
              <h2>
                Rosane Rocha, costureira e cuidado com a sua <em>autoestima.</em>
              </h2>
              <p>
                Mãe, empreendedora desde nova e apaixonada por moda, Rosane trabalha há mais de 25
                anos com roupa, ajustes e tudo aquilo que faz uma peça voltar a ter sentido no corpo
                e na rotina.
              </p>
              <p>
                Foram 15 anos como gerente de vendas Avon, ouvindo mulheres, entendendo estilos e
                vendo de perto como se sentir bem com a própria imagem pode mudar o dia.
              </p>
              <blockquote>
                “Uma roupa bem ajustada não é só questão de tamanho. É quando você se olha no
                espelho e se sente bem de novo.”
              </blockquote>
              <div className="rosane-highlights">
                <span>
                  <strong>25+ anos</strong> cuidando de roupas
                </span>
                <span>
                  <strong>15 anos</strong> de experiência com moda
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="avaliacoes" className="section-block section-block--paper">
          <div className="ds-container">
            <div className="reviews-header">
              <div>
                <p className="ds-kicker">Depoimentos reais</p>
                <h2>
                  Avaliações de quem confia no <em>Espaço Dzane.</em>
                </h2>
              </div>

              <div className="reviews-summary-card">
                <strong className="reviews-summary-card__score">5,0</strong>
                <div>
                  <div className="reviews-stars" aria-label="Nota 5 de 5 estrelas no Google">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="size-4" fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <a
                    href={contactLinks.googleProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    89 avaliações no Google <ArrowUpRight className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="native-reviews-grid">
              {reviews.map((review, index) => (
                <article
                  key={review.name}
                  className="native-review-card"
                  aria-label={`Avaliação ${index + 1} de ${reviews.length}`}
                >
                  <span className="native-review-card__stitch" aria-hidden="true" />
                  <div className="reviews-stars" aria-label="5 de 5 estrelas">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="size-4" fill="currentColor" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote>“{review.text}”</blockquote>
                  <footer className="native-review-card__author">
                    <span className="native-review-card__avatar" aria-hidden="true">
                      {review.initials}
                    </span>
                    <div>
                      <cite>{review.name}</cite>
                      <span>Cliente do Espaço Dzane</span>
                    </div>
                  </footer>
                </article>
              ))}
            </div>

            <div className="reviews-actions">
              <a
                href={contactLinks.googleProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-button ds-button--outline"
              >
                Ver todas as 89 avaliações no Google{" "}
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href={contactLinks.googleReview}
                target="_blank"
                rel="noopener noreferrer"
                className="ds-button ds-button--dark"
              >
                Deixar uma avaliação no Google{" "}
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section id="perguntas" className="section-block faq-section">
          <div className="ds-container faq-grid">
            <div className="faq-intro">
              <p className="ds-kicker">Perguntas frequentes</p>
              <h2>
                Dúvidas comuns antes de enviar sua <em>peça.</em>
              </h2>
              <p>
                Reunimos as perguntas que mais chegam no WhatsApp sobre endereço, horários, ajustes
                e envio por Uber Moto.
              </p>
            </div>
            <div className="faq-list">
              {faqs.map((faq) => (
                <details key={faq.question} className="faq-item">
                  <summary>
                    <span>{faq.question}</span>
                    <ChevronDown className="faq-item__icon size-5" aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="section-block">
          <div className="ds-container">
            <div className="section-intro contact-intro">
              <div>
                <p className="ds-kicker">Contatos oficiais</p>
                <h2>Fale com quem vai cuidar da sua peça.</h2>
              </div>
              <p>
                Atendimento de segunda a sexta-feira, das 10h às 19h. Para orçamento e
                disponibilidade, o WhatsApp é o caminho mais rápido.
              </p>
            </div>
            <div className="contact-grid">
              <a
                href={contactLinks.address}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <span className="contact-card__ticket">contato 01</span>
                <span className="contact-card__icon">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <small>Endereço</small>
                  <strong>Rua João Gualberto Braga, 96</strong>
                  <em>Campo Grande, RJ · CEP 23092-520 · Ver rota</em>
                </span>
                <ArrowUpRight className="contact-card__arrow size-4" aria-hidden="true" />
              </a>
              <a href={contactLinks.phone} className="contact-card">
                <span className="contact-card__ticket">contato 02</span>
                <span className="contact-card__icon">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <small>Telefone e WhatsApp</small>
                  <strong>(21) 99028-9491</strong>
                  <em>Seg a sex, 10h às 19h · Toque para ligar</em>
                </span>
                <ArrowUpRight className="contact-card__arrow size-4" aria-hidden="true" />
              </a>
              <a
                href={contactLinks.instagramAtelier}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <span className="contact-card__ticket">contato 03</span>
                <span className="contact-card__icon">
                  <Instagram className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <small>Instagram do ateliê</small>
                  <strong>@espacodzane</strong>
                  <em>Acompanhar novidades</em>
                </span>
                <ArrowUpRight className="contact-card__arrow size-4" aria-hidden="true" />
              </a>
              <a
                href={contactLinks.instagramRose}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card"
              >
                <span className="contact-card__ticket">contato 04</span>
                <span className="contact-card__icon">
                  <Instagram className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <small>Instagram</small>
                  <strong>@rosesrocha10</strong>
                  <em>Visitar perfil</em>
                </span>
                <ArrowUpRight className="contact-card__arrow size-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="cta-band__stitch" aria-hidden="true" />
          <span className="cta-band__seal" aria-hidden="true">
            D
          </span>
          <div className="ds-container cta-band__inner">
            <div>
              <p className="ds-kicker">Seu próximo passo</p>
              <h2>Me manda uma foto da sua peça.</h2>
              <p>
                Conte o que você quer ajustar e combinamos o melhor caminho — no ateliê ou por Uber
                Moto.
              </p>
            </div>
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="ds-button ds-button--whatsapp"
            >
              <MessageCircle className="size-5" aria-hidden="true" /> Abrir conversa no WhatsApp{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="ds-footer">
        <div className="ds-container ds-footer__inner">
          <a href={contactLinks.address} target="_blank" rel="noopener noreferrer">
            Espaço Dzane · R. João Gualberto Braga, 96, Campo Grande, RJ · CEP 23092-520 · Seg a
            sex, 10h às 19h
          </a>
          <span className="ds-footer__socials">
            <a href={contactLinks.instagramAtelier} target="_blank" rel="noopener noreferrer">
              @espacodzane
            </a>{" "}
            ·{" "}
            <a href={contactLinks.instagramRose} target="_blank" rel="noopener noreferrer">
              @rosesrocha10
            </a>
          </span>
          <a
            href="https://wa.me/5511977664031?text=Ol%C3%A1%2C%20vim%20pelo%20site%20do%20Espa%C3%A7o%20Dzane."
            target="_blank"
            rel="noopener noreferrer"
            className="developer-credit"
          >
            Desenvolvido por <strong>JVS Marketing</strong>{" "}
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
        </div>
      </footer>

      <a
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Falar com o Espaço Dzane no WhatsApp"
      >
        <MessageCircle className="size-6" fill="currentColor" aria-hidden="true" />
      </a>
    </div>
  );
}
