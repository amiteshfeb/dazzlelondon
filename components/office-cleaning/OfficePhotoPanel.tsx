type OfficePhotoPanelProps = {
  src: string;
  alt: string;
  label: string;
};

export function OfficePhotoPanel({ src, alt, label }: OfficePhotoPanelProps) {
  return (
    <figure className="oc-photo-panel">
      <img src={src} alt={alt} loading="lazy" />
      <span className="oc-photo-stars" aria-hidden="true">✦　·　✧</span>
      <figcaption>{label}</figcaption>
    </figure>
  );
}
