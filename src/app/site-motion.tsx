"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const motionTargets = [
  ".home-projects__heading > *",
  ".project-filters__button",
  ".project-card__media",
  ".project-card__caption > *",
  ".home-projects__all",
  ".project-index__filter-group",
  ".project-index__select-label",
  ".project-index__media",
  ".project-index__card-copy > *",
  ".about-details__group",
  ".about-story > h2",
  ".about-story__copy > p",
  ".about-story__image",
  ".about-section-label",
  ".about-experience__row",
  ".about-approach__row > *",
  ".about-principle > *",
  ".contact-details__group",
  ".contact-form > *",
  ".contact-form__fields > input",
  ".contact-form__fields > .contact-form__message",
  ".contact-form__actions > *",
  ".contact-location__image",
  ".contact-location__copy > *",
  ".policy-page__notice > *",
  ".policy-page__contents > *",
  ".policy-page__body section > h2",
  ".policy-page__body section > p",
  ".policy-page__body section li",
  ".home-footer__topline > *",
  ".home-footer__headline > span",
  ".home-footer__contact > *",
  ".home-footer__column",
  ".site-footer__topline",
  ".site-footer > h2",
  ".site-footer__email",
  ".site-footer__bottom > *",
].join(",");

export default function SiteMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      return;
    }

    const animations: Animation[] = [];
    let sequence = 0;
    const reveal = (target: HTMLElement) => {
      animations.push(
        target.animate(
          [
            { opacity: 0, transform: "translateY(28px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          {
            duration: 720,
            easing: "cubic-bezier(0.2, 0.7, 0.2, 1)",
            delay: (sequence++ % 5) * 45,
            fill: "both",
          },
        ),
      );
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            reveal(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    for (const target of document.querySelectorAll<HTMLElement>(motionTargets)) {
      const bounds = target.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) {
        reveal(target);
      } else {
        observer.observe(target);
      }
    }

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
      }
    };

    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      motionPreference.removeEventListener("change", handleMotionPreferenceChange);
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [pathname]);

  return null;
}