import { ButtonLink } from "@/components/ui/ButtonLink";
import { Logo } from "@/components/ui/Logo";
import { SiteLink } from "@/components/ui/SiteLink";
import { MenuNav } from "./MenuNav";
import { contact, primaryAction, primaryNav } from "./site";
import styles from "./SiteHeader.module.css";

/**
 * Desktop: logo and primary action sit in the page flow and scroll away;
 * the centred menu pill stays fixed (reference behaviour).
 * Below 1024px: a fixed bar holds the logo tile and the menu toggle.
 */
export function SiteHeader() {
  return (
    <header className={styles.header} data-site-header>
      <SiteLink href="/" className={styles.desktopLogo}>
        <Logo width={152} priority fetchPriority="low" />
      </SiteLink>

      <MenuNav
        items={primaryNav}
        action={primaryAction}
        contact={contact}
        logoLight={<Logo width={104} tile priority fetchPriority="low" />}
        logoDark={<Logo width={104} tile variant="dark" />}
      />

      <ButtonLink href={primaryAction.href} className={styles.desktopAction}>
        {primaryAction.label}
      </ButtonLink>
    </header>
  );
}
