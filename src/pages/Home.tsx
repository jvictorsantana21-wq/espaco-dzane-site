/**
 * Design: Sistema de referência aplicado ao Espaço Dizane.
 * Princípios deste arquivo: superfícies glass, escala Inter/Manrope, cartões arredondados,
 * sombras suaves, motion de 0,8 s e paleta extraída do cartão do ateliê.
 */
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  Scissors,
  Shirt,
  Sparkles,
} from "lucide-react";

const services = [
  { title: "Ajustes de caimento", description: "Barras, cinturas, mangas, laterais e pequenos ajustes para a roupa vestir melhor.", icon: Ruler },
  { title: "Consertos e recuperação", description: "Zíperes, botões, rasgos, forros e reparos que devolvem vida às suas peças.", icon: Scissors },
  { title: "Transformações", description: "Mudanças possíveis para atualizar uma roupa que ainda tem história para vestir.", icon: Sparkles },
  { title: "Peças do dia a dia", description: "Jeans, vestidos, camisas, saias, uniformes e outras peças que pedem acabamento.", icon: Shirt },
];

const steps = [
  ["Você manda uma foto", "Conta o que quer ajustar, consertar ou transformar."],
  ["A gente combina a avaliação", "Quando precisar de prova ou análise de tecido, você recebe a orientação pelo WhatsApp."],
  ["Sua peça volta para a rotina", "O prazo e a retirada são confirmados conforme o serviço escolhido."],
];

const contactLinks = {
  whatsapp: "https://wa.me/5521990289491?text=Ol%C3%A1%2C%20gostaria%20de%20falar%20sobre%20um%20ajuste%20de%20roupa.",
  phone: "tel:+5521990289491",
  address: "https://www.google.com/maps/dir/?api=1&destination=Rua%20Joao%20Gualberto%20Braga%2096%2C%20Campo%20Grande%2C%20Rio%20de%20Janeiro%2C%20RJ",
  googleReview: "https://www.google.com/search?kgmid=/g/11wr68cn2x&q=Espa%C3%A7o+Dzane#lrd=0x9be1593f26a339:0xc43f72f93c501a64,3,,,,",
  instagramAtelier: "https://www.instagram.com/espacodzane/",
  instagramRose: "https://www.instagram.com/rosesrocha10/",
};

export default function Home() {
  return (
    <div className="home-shell">
      <header className="ds-nav">
        <div className="ds-container ds-nav__inner">
          <a href="#inicio" className="brand-lockup" aria-label="Ir para o início do Espaço D'zane">
            <img className="brand-logo" src="/assets/espaco-dzane-logo-oficial-trim.png" alt="Espaço D'zane — Ateliê de Costura" />
          </a>
          <nav className="ds-nav__links" aria-label="Navegação principal">
            <a href="#servicos">Serviços</a>
            <a href="#atelie">O ateliê</a>
            <a href="#rosane">A Rosane</a>
            <a href="#avaliacoes">Avaliações</a>
            <a href="#contato">Contato</a>
          </nav>
          <a href={contactLinks.whatsapp} target="_blank" rel="noreferrer" className="nav-contact" aria-label="Falar com Espaço D'zane no WhatsApp">
            <MessageCircle className="size-4" aria-hidden="true" /> <span>Falar no WhatsApp</span><ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="inicio">
        <section className="ds-container hero-wrap">
          <div className="hero-card">
            <img src="/assets/espaco-dzane-hero-atelie-real.jpeg" alt="Ateliê real do Espaço D'zane com máquinas de costura e carretéis coloridos" className="hero-card__image" />
            <div className="hero-card__wash" aria-hidden="true" />
            <div className="hero-card__stitch" aria-hidden="true" />
            <div className="hero-card__content">
              <a href={contactLinks.address} target="_blank" rel="noreferrer" className="status-pill animate-slide-up"><MapPin className="size-3.5" aria-hidden="true" /> Campo Grande · Zona Oeste do Rio</a>
              <h1 className="animate-slide-up animate-delay-200">Sua roupa merece <em>cuidado</em> até no caimento.</h1>
              <p className="hero-card__copy animate-slide-up animate-delay-400">Tem roupa que só precisa de um bom ajuste para voltar a fazer sentido. Me manda uma foto e a gente vê o melhor caminho.</p>
              <div className="hero-actions animate-slide-up animate-delay-600">
                <a href={contactLinks.whatsapp} target="_blank" rel="noreferrer" className="ds-button ds-button--whatsapp"><MessageCircle className="size-5" aria-hidden="true" /> Pedir orçamento <ArrowRight className="size-4" aria-hidden="true" /></a>
                <a href="#servicos" className="ds-button ds-button--glass">Ver serviços <ChevronRight className="size-4" aria-hidden="true" /></a>
              </div>
              <p className="hero-signature animate-slide-up animate-delay-800"><span className="hero-signature__loop">D</span> feito com capricho, ponto por ponto.</p>
            </div>
            <a href={contactLinks.address} target="_blank" rel="noreferrer" className="hero-location animate-slide-up animate-delay-800"><span className="hero-location__dot" /><p><strong>Rua João Gualberto Braga, 96</strong><br />Campo Grande/RJ · Ver rota no mapa.</p></a>
            <p className="hero-caption">Espaço D'zane · ateliê em Campo Grande/RJ</p>
          </div>
        </section>

        <section id="servicos" className="section-block">
          <div className="ds-container">
            <div className="section-intro">
              <div><p className="ds-kicker">O que dá para resolver</p><h2>Costura boa faz a roupa parecer <em>sua</em> de novo.</h2></div>
              <p>Me manda uma foto da peça, conta o que está incomodando e a Rosane te orienta sobre o melhor caminho. O orçamento final é combinado conforme o ajuste.</p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => {
                const Icon = service.icon;
                return <article className="service-card" key={service.title}>
                  <span className="service-card__stitch" aria-hidden="true" />
                  <span className="service-card__ticket">ficha 0{index + 1}</span>
                  <span className="service-card__measure" aria-hidden="true">0 1 2 3 4</span>
                  <span className="service-card__icon"><Icon className="size-5" aria-hidden="true" /></span>
                  <span className="service-card__number">0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href={contactLinks.whatsapp} target="_blank" rel="noreferrer" className="service-card__link">Perguntar sobre este serviço <ArrowRight className="size-4" aria-hidden="true" /></a>
                </article>;
              })}
            </div>
          </div>
        </section>

        <section className="section-block section-block--paper">
          <div className="ds-container process-card">
            <div className="process-card__intro"><span className="process-card__ticket">caderno de medidas</span><p className="ds-kicker">Como funciona</p><h2>Resolver uma peça pode ser <em>simples.</em></h2><p>Sem enrolação: você conta o que precisa, combinamos a melhor forma de olhar sua roupa e eu te digo o próximo passo.</p><a href={contactLinks.whatsapp} target="_blank" rel="noreferrer" className="ds-button ds-button--whatsapp">Me mandar uma foto <ArrowRight className="size-4" aria-hidden="true" /></a></div>
            <div className="process-list">
              {steps.map(([title, description], index) => <article key={title} className="process-item"><span>{index + 1}</span><div><h3>{title}</h3><p>{description}</p></div><Check className="size-5" aria-hidden="true" /></article>)}
            </div>
          </div>
        </section>

        <section id="atelie" className="section-block">
          <div className="ds-container atelier-grid">
            <div className="atelier-photo-card"><img src="/assets/espaco-dzane-atelie-rosane.jpeg" alt="Rosane Rocha no interior do ateliê Espaço D'zane, em Campo Grande" className="atelier-photo-card__image--real" /><span>Espaço D'zane · Campo Grande</span><i className="atelier-photo-card__tag">caderno do ateliê</i></div>
            <div className="atelier-copy"><p className="ds-kicker">O ateliê</p><h2>Onde cada peça é olhada com tempo e atenção.</h2><p>É aqui que a Rosane recebe cada peça, conversa sobre o que você precisa e cuida dos detalhes para a roupa voltar a vestir bem na sua rotina.</p><div className="atelier-note"><span>✦</span><p><strong>Feito para durar.</strong><br />Ajustar é aproveitar melhor o que você já escolheu vestir.</p></div><a href={contactLinks.address} target="_blank" rel="noreferrer" className="atelier-address">Rua João Gualberto Braga, 96 · Campo Grande/RJ <ArrowUpRight className="size-4" aria-hidden="true" /></a></div>
          </div>
        </section>

        <section id="rosane" className="rosane-section">
          <div className="ds-container rosane-card">
            <div className="rosane-photo-slot">
              <img src="/assets/espaco-dzane-rosane-rocha.jpeg" alt="Rosane Rocha no ateliê Espaço D'zane" className="rosane-photo-slot__image" />
              <span className="rosane-photo-slot__tag">quem cuida da sua peça</span>
            </div>
            <div className="rosane-copy">
              <p className="ds-kicker">Por trás do Espaço D'zane</p>
              <h2>Rosane Rocha, cuidado com roupa e com a <em>autoestima.</em></h2>
              <p>Mãe, empreendedora desde nova e apaixonada por moda, Rosane trabalha há mais de 25 anos com roupa, ajustes e tudo aquilo que faz uma peça voltar a ter sentido no corpo e na rotina.</p>
              <p>Foram 15 anos como gerente de vendas Avon, ouvindo mulheres, entendendo estilos e vendo de perto como se sentir bem com a própria imagem pode mudar o dia.</p>
              <blockquote>“Uma roupa bem ajustada não é só questão de tamanho. É quando você se olha no espelho e se sente bem de novo.”</blockquote>
              <div className="rosane-highlights"><span><strong>25+ anos</strong> cuidando de roupas</span><span><strong>15 anos</strong> de experiência com moda</span></div>
            </div>
          </div>
        </section>

        <section id="avaliacoes" className="reviews-widget-section">
          <div className="ds-container">
            <div className="reviews-widget-topline">
              <p className="ds-kicker">Depoimentos reais</p>
              <a href={contactLinks.googleReview} target="_blank" rel="noreferrer" className="review-widget-action">Deixar uma avaliação no Google <ExternalLink className="size-4" aria-hidden="true" /></a>
            </div>
            <div className="reviews-widget-frame">
              <iframe
                src="https://espaco-dzane-avaliacoes.vercel.app/widget"
                title="Avaliações do Espaço D'zane"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>

        <section id="contato" className="section-block">
          <div className="ds-container">
            <div className="section-intro contact-intro"><div><p className="ds-kicker">Contatos oficiais</p><h2>Fale com quem vai cuidar da sua peça.</h2></div><p>Escolha o canal que for mais prático para você. Para orçamento e disponibilidade, o WhatsApp é o caminho mais rápido.</p></div>
            <div className="contact-grid">
              <a href={contactLinks.address} target="_blank" rel="noreferrer" className="contact-card"><span className="contact-card__ticket">contato 01</span><span className="contact-card__icon"><MapPin className="size-5" aria-hidden="true" /></span><span><small>Endereço</small><strong>Rua João Gualberto Braga, 96</strong><em>Campo Grande/RJ · Ver rota</em></span><ArrowUpRight className="contact-card__arrow size-4" aria-hidden="true" /></a>
              <a href={contactLinks.phone} className="contact-card"><span className="contact-card__ticket">contato 02</span><span className="contact-card__icon"><Phone className="size-5" aria-hidden="true" /></span><span><small>Telefone e WhatsApp</small><strong>(21) 99028-9491</strong><em>Toque para ligar</em></span><ArrowUpRight className="contact-card__arrow size-4" aria-hidden="true" /></a>
              <a href={contactLinks.instagramAtelier} target="_blank" rel="noreferrer" className="contact-card"><span className="contact-card__ticket">contato 03</span><span className="contact-card__icon"><Instagram className="size-5" aria-hidden="true" /></span><span><small>Instagram do ateliê</small><strong>@espacodzane</strong><em>Acompanhar novidades</em></span><ArrowUpRight className="contact-card__arrow size-4" aria-hidden="true" /></a>
              <a href={contactLinks.instagramRose} target="_blank" rel="noreferrer" className="contact-card"><span className="contact-card__ticket">contato 04</span><span className="contact-card__icon"><Instagram className="size-5" aria-hidden="true" /></span><span><small>Instagram</small><strong>@rosesrocha10</strong><em>Visitar perfil</em></span><ArrowUpRight className="contact-card__arrow size-4" aria-hidden="true" /></a>
            </div>
          </div>
        </section>

        <section className="cta-band">
          <div className="cta-band__stitch" aria-hidden="true" />
          <span className="cta-band__seal" aria-hidden="true">D</span>
          <div className="ds-container cta-band__inner"><div><p className="ds-kicker">Seu próximo passo</p><h2>Me manda uma foto da sua peça.</h2><p>Me conta o que você quer ajustar e eu te digo por onde a gente começa.</p></div><a href={contactLinks.whatsapp} target="_blank" rel="noreferrer" className="ds-button ds-button--whatsapp"><MessageCircle className="size-5" aria-hidden="true" /> Abrir conversa no WhatsApp <ArrowRight className="size-4" aria-hidden="true" /></a></div>
        </section>
      </main>

      <footer className="ds-footer"><div className="ds-container ds-footer__inner"><a href={contactLinks.address} target="_blank" rel="noreferrer">Espaço D'zane · Ateliê de Costura · Campo Grande, Rio de Janeiro</a><span className="ds-footer__socials"><a href={contactLinks.instagramAtelier} target="_blank" rel="noreferrer">@espacodzane</a> · <a href={contactLinks.instagramRose} target="_blank" rel="noreferrer">@rosesrocha10</a></span><a href="https://wa.me/5511977664031?text=Ol%C3%A1%2C%20vim%20pelo%20site%20do%20Espa%C3%A7o%20D%27zane." target="_blank" rel="noreferrer" className="developer-credit">Desenvolvido por <strong>JVS Marketing</strong> <ArrowUpRight className="size-3" aria-hidden="true" /></a></div></footer>
      <a href={contactLinks.whatsapp} target="_blank" rel="noreferrer" className="floating-whatsapp" aria-label="Falar no WhatsApp"><MessageCircle className="size-6" fill="currentColor" aria-hidden="true" /></a>
    </div>
  );
}
