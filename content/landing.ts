import type { DemoStageConfig } from "@/components/landing/DemoStage";

type LinkCta = {
  label: string;
  href: string;
};

type HeroContent = {
  kicker: string;
  brand: string;
  promise: string;
  support: string;
  primaryCta: LinkCta;
  secondaryCta: LinkCta;
  signals: string[];
  mapLabels: {
    restaurant: string;
    supplier: string;
    courier: string;
    note: string;
  };
};

type CompactCard = {
  title: string;
  description: string;
};

type FlowStep = {
  step: string;
  title: string;
  description: string;
};

type DemoEvidence = {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  media: DemoStageConfig;
};

type FinalAction = {
  label: string;
  hint: string;
};

export type LandingContent = {
  hero: HeroContent;
  cityProblem: {
    eyebrow: string;
    title: string;
    description: string;
    cards: CompactCard[];
  };
  promise: {
    eyebrow: string;
    title: string;
    description: string;
    pillars: CompactCard[];
    quietProof: string;
  };
  serviceFlow: {
    eyebrow: string;
    title: string;
    description: string;
    steps: FlowStep[];
  };
  productSignals: {
    eyebrow: string;
    title: string;
    cards: CompactCard[];
  };
  demoEvidence: DemoEvidence;
  finalCta: {
    eyebrow: string;
    title: string;
    description: string;
    actions: FinalAction[];
  };
};

export const landingContent: LandingContent = {
  hero: {
    kicker: "B2B para hostelería urbana",
    brand: "MotoCargo",
    promise: "Reposición rápida desde proveedores cercanos para restaurantes en ciudades compactas.",
    support:
      "Pensado para Sevilla: menos stock inmovilizado, menos llamadas sueltas y una forma más simple de recibir producto cuando el servicio no puede esperar.",
    primaryCta: {
      label: "Ver producto",
      href: "#producto"
    },
    secondaryCta: {
      label: "Ver la app",
      href: "#app"
    },
    signals: ["Pedido urgente", "Proveedor cercano", "Entrega dentro de la ciudad"],
    mapLabels: {
      restaurant: "Restaurante",
      supplier: "Proveedor cercano",
      courier: "Entrega coordinada",
      note: "Centro urbano · acceso delicado · tiempo real"
    }
  },
  cityProblem: {
    eyebrow: "El problema real",
    title: "Las cocinas del centro no compran como una nave industrial.",
    description:
      "En barrios densos, con calles estrechas y acceso más complicado para vehículos grandes, acumular stock no siempre es viable. La compra necesita ser más local, más frecuente y mejor coordinada.",
    cards: [
      {
        title: "Servicio en marcha",
        description: "Cuando falta producto a media jornada, esperar al siguiente reparto no es una opción cómoda."
      },
      {
        title: "Menos margen para almacenar",
        description: "En restauración urbana, el espacio manda. Comprar enorme por adelantado no siempre encaja con la operación."
      },
      {
        title: "Acceso y ciudad",
        description: "El centro histórico pide entregas más ligeras, mejor sincronizadas y adaptadas al ritmo real de la ciudad."
      }
    ]
  },
  promise: {
    eyebrow: "La propuesta",
    title: "MotoCargo quiere convertir la reposición urbana en un servicio B2B simple.",
    description:
      "El objetivo no es otro marketplace genérico. Es una capa de compra y entrega para que un restaurante encuentre proveedor cercano, pida rápido y reciba dentro de la ciudad con menos fricción.",
    pillars: [
      {
        title: "Compra por necesidad real",
        description: "Urgencia, conveniencia o reposición diaria. El flujo parte de lo que falta en cocina, no de un panel administrativo."
      },
      {
        title: "Red local de proveedores",
        description: "El valor está en la proximidad: oferta cercana, tiempos más cortos y una operación mejor ajustada a Sevilla."
      },
      {
        title: "Entrega pensada para ciudad compacta",
        description: "MotoCargo se apoya en una logística más ligera para entrar donde la compra grande o el vehículo grande no encajan igual de bien."
      }
    ],
    quietProof: "Espacio reservado para futuros pilotos con restaurantes y proveedores locales."
  },
  serviceFlow: {
    eyebrow: "Cómo debería funcionar",
    title: "Tres movimientos claros, sin cambiar de contexto.",
    description:
      "La versión ideal del producto es sencilla: el restaurante lanza la necesidad, el proveedor cercano responde y MotoCargo encaja la entrega dentro del ritmo urbano.",
    steps: [
      {
        step: "01",
        title: "El restaurante pide",
        description: "Busca por categoría, revisa proveedor y emite un pedido rápido con lo que necesita ahora."
      },
      {
        step: "02",
        title: "El proveedor confirma",
        description: "La oferta local se presenta de forma clara para aceptar, preparar y servir el pedido sin ida y vuelta manual."
      },
      {
        step: "03",
        title: "La ciudad recibe mejor",
        description: "MotoCargo coordina una entrega más ligera y más cercana al centro, alineada con calles, horarios y operación real."
      }
    ]
  },
  productSignals: {
    eyebrow: "Qué importa del producto",
    title: "Menos ruido. Más capacidad para comprar y recibir bien.",
    cards: [
      {
        title: "Velocidad",
        description: "Encontrar proveedor y cerrar pedido sin perder tiempo entre llamadas, chats y listas."
      },
      {
        title: "Claridad",
        description: "Catálogo, producto, carrito y checkout en el mismo idioma operativo de un restaurante."
      },
      {
        title: "Proximidad",
        description: "Una herramienta pensada para oferta cercana y reparto dentro de la misma ciudad."
      },
      {
        title: "Continuidad",
        description: "La compra no termina en el pago; sigue hasta la confirmación de entrega."
      }
    ]
  },
  demoEvidence: {
    eyebrow: "Prueba de producto",
    title: "La app ya enseña la dirección del servicio.",
    description:
      "Hoy la experiencia corre como demo local, pero ya deja ver el núcleo del producto: descubrir proveedores, entrar en catálogo, pedir y cerrar un flujo continuo de compra.",
    bullets: ["Catálogo por proveedor", "Pedido y checkout en un recorrido único", "Base lista para vídeo, poster o embed"],
    media: {
      mode: "placeholder",
      title: "App restaurante",
      caption: "El producto ya existe en software: búsqueda, catálogo, carrito, checkout y confirmación."
    }
  },
  finalCta: {
    eyebrow: "Siguiente paso",
    title: "Una landing para presentar la idea grande y dejar que la app la respalde.",
    description:
      "Cuando toque publicar, esta base podrá conectar demo, vídeo y repositorio sin convertirlos en el centro del discurso. Primero va la promesa del producto.",
    actions: [
      {
        label: "Demo local",
        hint: "Conectar cuando convenga"
      },
      {
        label: "Vídeo walkthrough",
        hint: "Añadir después"
      },
      {
        label: "Repositorio",
        hint: "Enlace futuro"
      }
    ]
  }
};
