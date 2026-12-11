"use client";

import { useState } from "react";
import type { ContactDetails } from "@/features/navigation/contact-details";
import styles from "./ContactPage.module.css";

type Map = NonNullable<ContactDetails["map"]>;

/**
 * Click-to-load map. Nothing is requested from the map provider until the
 * visitor asks for it. The outbound link works without JavaScript.
 */
export function ContactMap({ map, address }: { map: Map; address: readonly string[] }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={styles.map}>
      {loaded ? (
        <iframe
          className={styles.mapFrame}
          src={map.embedUrl}
          title={`Map showing ${address.join(", ")}`}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className={styles.mapFacade}>
          <p>
            The map is provided by {map.provider}. Loading it connects to {map.provider}, which
            may record your visit.
          </p>
          <button type="button" className={styles.mapButton} onClick={() => setLoaded(true)} data-needs-js="">
            Show map
          </button>
        </div>
      )}
      <a href={map.linkUrl} target="_blank" rel="noopener noreferrer" className={styles.mapLink}>
        Open in {map.provider}
        <span className="visually-hidden"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
