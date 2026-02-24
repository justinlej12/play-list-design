import { html, fixture, expect } from '@open-wc/testing';
import "../play-list-design.js";

describe("PlayListDesign test", () => {
  let element;
  beforeEach(async () => {
    element = await fixture(html`
      <play-list-design
        title="title"
      ></play-list-design>
    `);
  });

  it("basic will it blend", async () => {
    expect(element).to.exist;
  });

  it("passes the a11y audit", async () => {
    await expect(element).shadowDom.to.be.accessible();
  });
});
