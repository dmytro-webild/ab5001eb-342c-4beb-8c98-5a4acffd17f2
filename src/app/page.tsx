"use client";

import ReactLenis from "lenis/react";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarLayoutFloatingOverlay from "@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay";
import HeroSplit from "@/components/sections/hero/HeroSplit";
import SplitAbout from "@/components/sections/about/SplitAbout";
import FeatureCardTwelve from "@/components/sections/feature/FeatureCardTwelve";
import ContactSplitForm from "@/components/sections/contact/ContactSplitForm";
import FooterCard from "@/components/sections/footer/FooterCard";

export default function AutodomyPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="soft"
      contentWidth="medium"
      sizing="medium"
      background="noise"
      cardStyle="solid"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="solid"
      headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            brandName="Autodomy"
            navItems={[
              { name: "Servicios", id: "servicios" },
              { name: "Autodomy Webs", id: "webs" },
              { name: "Cómo Funciona", id: "funciona" },
              { name: "Contacto", id: "contacto" },
            ]}
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroSplit
            title="Digitalizamos tu taller mecánico"
            description="Suscripciones de webs especializadas y herramientas de IA como nuestro próximo WhatsApp AI para optimizar tu gestión y atraer más clientes."
            background={{ variant: "glowing-orb" }}
            imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3ClpMwbniClLYQV67UM8FbXd0z5/uploaded-1777229736351-szqrpst6.png"
            buttons={[{ text: "Empezar ahora", href: "#contacto" }]}
            mediaAnimation="opacity"
          />
        </div>

        <div id="servicios" data-section="servicios">
          <SplitAbout
            title="Soluciones para talleres modernos"
            description="En Autodomy nos enfocamos en el sector automoción, eliminando fricciones técnicas para que te centres en reparar vehículos."
            bulletPoints={[
              { title: "Webs de Suscripción", description: "Páginas optimizadas para captar clientes en tu zona." },
              { title: "WhatsApp IA", description: "Próximamente: Automatiza citas y consultas 24/7." },
              { title: "Soporte sectorial", description: "Entendemos tu negocio y tus necesidades únicas." }
            ]}
            textboxLayout="split"
            useInvertedBackground={false}
            mediaAnimation="opacity"
          />
        </div>

        <div id="webs" data-section="webs">
          <FeatureCardTwelve
            title="Autodomy Webs"
            description="Plataformas pensadas para talleres que quieren destacar."
            animationType="slide-up"
            features={[
              { id: "perf", label: "Rendimiento", title: "Velocidad extrema", items: ["Carga ultrarrápida", "SEO local avanzado", "Optimizado móvil"] },
              { id: "tech", label: "Tecnología", title: "IA integrada", items: ["Próximo: IA de gestión", "Panel intuitivo", "Integración CRM"] }
            ]}
            textboxLayout="split"
            useInvertedBackground={false}
          />
        </div>

        <div id="contacto" data-section="contacto">
          <ContactSplitForm
            title="¿Hablamos de tu taller?"
            description="Solicita información sobre nuestras suscripciones o únete a la lista de espera de nuestro WhatsApp AI."
            inputs={[
              { name: "name", type: "text", placeholder: "Tu nombre" },
              { name: "email", type: "email", placeholder: "Tu correo electrónico" }
            ]}
            useInvertedBackground={false}
          />
        </div>

        <FooterCard
          logoText="Autodomy Solutions"
          copyrightText="© 2025 Autodomy Solutions. Todos los derechos reservados."
        />
      </ReactLenis>
    </ThemeProvider>
  );
}