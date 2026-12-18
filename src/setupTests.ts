// jest-dom adds custom jest matchers for asserting on DOM nodes.
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// react-router v7 uses TextEncoder, which jsdom does not provide.
Object.assign(global, { TextEncoder, TextDecoder });

// jsdom has no IntersectionObserver. This stand-in reports every observed
// element as on screen straight away, so useScrollAnimation reveals content.
class MockIntersectionObserver {
  private callback: IntersectionObserverCallback;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
  }

  observe = (target: Element) => {
    this.callback(
      [{ isIntersecting: true, target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver
    );
  };

  unobserve = () => {};
  disconnect = () => {};
  takeRecords = () => [];
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
});

// jsdom does not lay out or scroll pages, and has no canvas.
// The scroll mock lets tests check where ScrollToTop jumps to;
// returning no 2D context makes InteractiveBackground skip drawing.
window.scrollTo = jest.fn() as unknown as typeof window.scrollTo;
HTMLCanvasElement.prototype.getContext = jest.fn(() => null) as unknown as typeof HTMLCanvasElement.prototype.getContext;

beforeEach(() => {
  window.location.hash = '';
  localStorage.clear();
});
