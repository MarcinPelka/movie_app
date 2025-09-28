/**
 * Scrolls the window to the top of the page
 * Uses requestAnimationFrame for optimal performance
 */
export const scrollToTop = (): void => {
  requestAnimationFrame(() => {
    window.scrollTo({ top: 0 });
  });
};
