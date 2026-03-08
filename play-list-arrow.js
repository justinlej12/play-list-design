import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";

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
        bubbles: true,
        composed: true,
        detail: { direction: this.direction }
      })
    );
  }
}

customElements.define("play-list-arrow", PlayListArrow);