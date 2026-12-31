import { SOCIAL_LINKS } from '@/data/navigation';

export function HeroSocialLinks() {
  return (
    <div className="hero-social-proof" aria-label="Dazzle social channels">
      <span>Follow Dazzle London</span>
      {SOCIAL_LINKS.slice(0, 4).map((social) => (
        <a key={social.label} href={social.href}>
          {social.label}
        </a>
      ))}
    </div>
  );
}
