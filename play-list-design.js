/**
 * Copyright 2026 Justin Lejeune
 * @license Apache-2.0
 */
import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";

class PlayListSlide extends DDDSuper(LitElement) {
  static properties = {
    topHeading: { type: String, attribute: "top-heading" },
    secondHeading: { type: String, attribute: "second-heading" }
  };

  static styles = [
    super.styles,
    css`
      :host {
        display: flex;
        flex-direction: column;
        min-width: 100%;
        height: 100%;
        padding: var(--ddd-spacing-8);
        box-sizing: border-box;
        background: var(--ddd-theme-default-slateLight);
        color: var(--ddd-theme-default-nittanyNavy);
      }

      .top {
        font-size: var(--ddd-font-size-sm);
        font-weight: var(--ddd-font-weight-bold);
        text-transform: uppercase;
        letter-spacing: 1px;
        color: var(--ddd-theme-default-beaverBlue);
        margin-bottom: var(--ddd-spacing-2);
      }

      .second {
        font-size: var(--ddd-font-size-4xl);
        font-weight: var(--ddd-font-weight-bold);
        margin-bottom: var(--ddd-spacing-4);
        color: var(--ddd-theme-default-nittanyNavy);
      }

      .content {
        flex: 1;
        overflow-y: auto;
        font-size: var(--ddd-font-size-md);
        line-height: 1.6;
        max-width: 700px;
      }
    `
  ];

  render() {
    return html`
      <div class="top">${this.topHeading}</div>
      <div class="second">${this.secondHeading}</div>
      <div class="content">
        <slot></slot>
      </div>
    `;
  }
}

class PlayListArrow extends DDDSuper(LitElement) {
  static properties = {
    direction: { type: String }
  };

  static styles = [
    super.styles,
    css`
      button {
        width: 44px;
        height: 44px;
        border-radius: var(--ddd-radius-circle);
        border: 2px solid var(--ddd-theme-default-beaverBlue);
        background: white;
        color: var(--ddd-theme-default-beaverBlue);
        cursor: pointer;
        font-size: 20px;
        font-weight: bold;
      }

      button:hover {
        background: var(--ddd-theme-default-beaverBlue);
        color: white;
      }
    `
  ];

  render() {
    return html`
      <button @click=${this._click}>
        ${this.direction === "left" ? "‹" : "›"}
      </button>
    `;
  }

  _click() {
    this.dispatchEvent(
      new CustomEvent("arrow-click", {
        composed: true,
        bubbles: true,
        detail: { direction: this.direction }
      })
    );
  }
}

class PlayListDot extends DDDSuper(LitElement) {
  static properties = {
    active: { type: Boolean },
    index: { type: Number }
  };

  static styles = [
    super.styles,
    css`
      button {
        width: 14px;
        height: 14px;
        border-radius: var(--ddd-radius-circle);
        border: none;
        margin: 0 var(--ddd-spacing-3);
        background: var(--ddd-theme-default-slateMaxLight);
        cursor: pointer;
        transition: all 0.2s ease;
      }

      button.active {
        background: var(--ddd-theme-default-beaverBlue);
      }
    `
  ];

  render() {
    return html`
      <button
        class=${this.active ? "active" : ""}
        @click=${this._click}>
      </button>
    `;
  }

  _click() {
    this.dispatchEvent(
      new CustomEvent("dot-click", {
        bubbles: true,
        composed: true,
        detail: { index: this.index }
      })
    );
  }
}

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

      @media (max-width: 768px) {
        .slides {
          height: 300px;
        }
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

customElements.define("play-list-slide", PlayListSlide);
customElements.define("play-list-arrow", PlayListArrow);
customElements.define("play-list-dot", PlayListDot);
customElements.define("play-list", PlayList);
      