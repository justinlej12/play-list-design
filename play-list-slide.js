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

customElements.define("play-list-slide", PlayListSlide);