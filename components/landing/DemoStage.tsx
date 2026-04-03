type DemoStageBase = {
  title?: string;
  caption?: string;
};

type DemoStagePlaceholder = DemoStageBase & {
  mode: "placeholder";
};

type DemoStageVideo = DemoStageBase & {
  mode: "video";
  videoSrc: string;
  posterSrc?: string;
};

type DemoStageEmbed = DemoStageBase & {
  mode: "embed";
  embedUrl: string;
};

export type DemoStageConfig = DemoStagePlaceholder | DemoStageVideo | DemoStageEmbed;

type DemoStageProps = {
  config: DemoStageConfig;
};

const proofLabels = ["Pedido emitido", "Proveedor confirmado", "Entrega en ciudad"];

export function DemoStage({ config }: DemoStageProps) {
  return (
    <div className="demo-stage-shell">
      <div className="demo-stage-frame">
        {config.mode === "placeholder" ? <PlaceholderStage title={config.title} caption={config.caption} /> : null}
        {config.mode === "video" ? (
          <video
            className="demo-stage-media"
            controls
            playsInline
            preload="metadata"
            poster={config.posterSrc}
            aria-label={config.title ?? "Video de demo"}
          >
            <source src={config.videoSrc} />
            Tu navegador no soporta vídeo HTML5.
          </video>
        ) : null}
        {config.mode === "embed" ? (
          <iframe
            className="demo-stage-media"
            src={config.embedUrl}
            title={config.title ?? "Embed de demo"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : null}
      </div>

      <div className="demo-stage-meta">
        {config.title ? <p className="demo-stage-title">{config.title}</p> : null}
        {config.caption ? <p className="demo-stage-caption">{config.caption}</p> : null}
      </div>
    </div>
  );
}

function PlaceholderStage({ title, caption }: Pick<DemoStagePlaceholder, "title" | "caption">) {
  return (
    <div className="demo-proof" aria-label={title ?? "Prueba visual del producto"}>
      <div className="demo-proof__screen">
        <div className="demo-proof__topline">
          <span className="demo-proof__pill">Prueba de producto</span>
          <span className="demo-proof__eyebrow">Restaurante · proveedor · entrega</span>
        </div>

        <div className="demo-proof__hero">
          <h3>{title ?? "App restaurante"}</h3>
          <p>{caption ?? "Preparado para vídeo local, poster o embed."}</p>
        </div>

        <div className="demo-proof__map">
          <span className="demo-proof__point demo-proof__point--restaurant">Restaurante</span>
          <span className="demo-proof__point demo-proof__point--supplier">Proveedor</span>
          <span className="demo-proof__point demo-proof__point--delivery">Entrega</span>
        </div>

        <div className="demo-proof__cards">
          <div className="demo-proof__card">
            <strong>Catálogo cercano</strong>
            <span>Proveedor local y pedido rápido</span>
          </div>
          <div className="demo-proof__card">
            <strong>Checkout continuo</strong>
            <span>Del producto a la confirmación sin ruptura</span>
          </div>
          <div className="demo-proof__card">
            <strong>Ciudad compacta</strong>
            <span>Entrega mejor adaptada al centro urbano</span>
          </div>
        </div>

        <div className="demo-proof__footer">
          {proofLabels.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
