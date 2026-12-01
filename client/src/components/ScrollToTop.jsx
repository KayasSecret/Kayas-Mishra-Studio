import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { scrollToSection } from "../utils/scrollToSection";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    requestAnimationFrame(() => {
      if (hash && pathname === "/" && scrollToSection(hash, { immediate: true, updateHash: false })) {
        return;
      }
      if (window.lenis) {
        window.lenis.scrollTo(0, {
          immediate: true,
          force: true,
        });
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: "auto",
        });
      }
    });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;