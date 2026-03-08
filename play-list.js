/**
 * Copyright 2026 Justin Lejeune
 * @license Apache-2.0
 */

import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";

// Import the other components
import "./play-list-slide.js";
import "./play-list-arrow.js";
import "./play-list-dot.js";

class PlayList extends DDDSuper(LitElement) {
  static properties = {
    index: { type: Number },
    _slideCount: { state: true }
  };

  constructor() {
    super();
    this.index = 0;
    this._slideCount = 0;
  }

  static styles = [
    super.styles,
    css`
      :host {
        display: block;
        position: relative;
        border: var(--ddd-border-md);
        border-radius: var(--ddd-radius-lg);
        background: var(--ddd-theme-default-slateLight);
        overflow: hidden;
        padding: 0 var(--ddd-spacing-8);
      }

      .slides {
        display: flex;
        transition: transform 0.4s ease;
        height: 400px;
      }

      ::slotted(play-list-slide) {
        min-width: 100%;
      }

      .arrows {
        position: absolute;
        top: 50%;
        left: 0;
        right: 0;
        display: flex;
        justify-content: space-between;
        transform: translateY(-50%);
        pointer-events: none;
      }

      play-list-arrow {
        pointer-events: auto;
      }

      .dots {
        display: flex;
        justify-content: flex-start;
        padding: var(--ddd-spacing-4) 0 var(--ddd-spacing-6) var(--ddd-spacing-8);
        background: var(--ddd-theme-default-slateLight);
      }
    `
  ];

  render() {
    return html`
      <div
        class="slides"
        style="transform: translateX(-${this.index * 100}%);"
      >
        <slot @slotchange=${this._handleSlotChange}></slot>
      </div>

      <div class="arrows">
        <play-list-arrow direction="left"></play-list-arrow>
        <play-list-arrow direction="right"></play-list-arrow>
      </div>

      <div class="dots">
        ${Array.from({ length: this._slideCount }).map(
          (_, i) => html`
            <play-list-dot
              .index=${i}
              .active=${i === this.index}>
            </play-list-dot>
          `
        )}
      </div>
    `;
  }

  _handleSlotChange(e) {
    const assigned = e.target.assignedElements({ flatten: true });
    this._slideCount = assigned.length;
  }

  connectedCallback() {
    super.connectedCallback();

    this.addEventListener("arrow-click", e => {
      if (this._slideCount === 0) return;

      if (e.detail.direction === "left") {
        this.index =
          this.index === 0
            ? this._slideCount - 1
            : this.index - 1;
      } else {
        this.index =
          this.index === this._slideCount - 1
            ? 0
            : this.index + 1;
      }
    });

    this.addEventListener("dot-click", e => {
      this.index = e.detail.index;
    });
  }
}

customElements.define("play-list", PlayList);