import { fixture, assert } from "@open-wc/testing";
import { html } from "lit/static-html.js";
import { describe, expect, it } from "vitest";
import ProgressTracker from "@/components/progress-tracker/progress-tracker";

describe("lh-progress-tracker", () => {
  it("should be defined", () => {
    const el = document.createElement("lh-progress-tracker");

    assert.instanceOf(el, ProgressTracker);
  });

  it("should render with default values", async () => {
    const el = await fixture(html`
      <lh-progress-tracker></lh-progress-tracker>
    `);

    assert.shadowDom.equal(
      el,
      `
      <ol class="lh-progress-tracker lh-progress-tracker--alignment-center lh-progress-tracker--orientation-horizontal" aria-label="progress tracker">
        <li class="lh-progress-tracker__step-wrapper">
      <div class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 1" aria-current="false" tabindex="0">
        <span aria-hidden="true">1</span>
      </div>
    </li>
        <li aria-hidden="true" class="lh-progress-tracker__connector-wrapper">
      <div class="lh-progress-tracker__connector lh-progress-tracker--incomplete"></div>
    </li>
    <li class="lh-progress-tracker__step-wrapper">
      <div class="lh-progress-tracker__step lh-progress-tracker--incomplete" aria-label="step 2" aria-current="false" tabindex="0">
        <span aria-hidden="true">2</span>
      </div>
    </li>
  </ol>
  `,
    );
  });

  describe("alignment prop: ", async () => {
    const realAlignment = "left";
    const fakeAlignment = "diagonal";

    it("should add correct class, if alignment exists", async () => {
      const el = await fixture(html`
        <lh-progress-tracker alignment="${realAlignment}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector("ol");

      expect(progressTrackerEl.className).toContain(
        `lh-progress-tracker--alignment-${realAlignment}`,
      );
    });

    it("should not add class, if alignment does not exist", async () => {
      const el = await fixture(html`
        <lh-progress-tracker alignment="${fakeAlignment}"></lh-progress-tracker>
      `);
      const progressTrackerEl = el.shadowRoot.querySelector("ol");

      expect(progressTrackerEl.className).not.toContain(
        `lh-progress-tracker--alignment-${fakeAlignment}`,
      );
    });
  });

  describe("orientation prop: ", async () => {
    const realOrientation = "vertical";
    const fakeOrientation = "zigzag";

    it("should add correct class, if orientation exists", async () => {
      const el = await fixture(
        html` <lh-progress-tracker
          orientation="${realOrientation}"
        ></lh-progress-tracker>`,
      );

      const progressTrackerEl = el.shadowRoot.querySelector("ol");

      expect(progressTrackerEl.className).toContain(
        `lh-progress-tracker--orientation-${realOrientation}`,
      );
    });

    it("should add correct class, if orientation exists", async () => {
      const el = await fixture(
        html` <lh-progress-tracker
          orientation="${fakeOrientation}"
        ></lh-progress-tracker>`,
      );

      const progressTrackerEl = el.shadowRoot.querySelector("ol");

      expect(progressTrackerEl.className).not.toContain(
        `lh-progress-tracker--orientation-${fakeOrientation}`,
      );
    });
  });

  describe("step content: ", async () => {
    it("should contain a step title slot when content is provided", async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3">
          <span slot="step-title-1">Title 1</span>
        </lh-progress-tracker>
      `);

      const titleSlot = el.shadowRoot.querySelector(
        'slot[name="step-title-1"]',
      ) as HTMLSlotElement;
      expect(titleSlot).to.exist;
      const assignedNodes = titleSlot.assignedNodes();
      expect(assignedNodes.length).to.be.greaterThan(0);
      expect(assignedNodes[0].textContent).to.equal("Title 1");
    });

    it("should contain a step description slot when content is provided", async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3">
          <span slot="step-title-1">Title 1</span>
          <span slot="step-description-1">Description 1</span>
        </lh-progress-tracker>
      `);

      const descriptionSlot = el.shadowRoot.querySelector(
        'slot[name="step-description-1"]',
      ) as HTMLSlotElement;
      expect(descriptionSlot).to.exist;
      const assignedNodes = descriptionSlot.assignedNodes();
      expect(assignedNodes.length).to.be.greaterThan(0);
      expect(assignedNodes[0].textContent).to.equal("Description 1");
    });

    it("should not reserve space for slot div when no content is entered", async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3"></lh-progress-tracker>
      `);

      const stepContent = el.shadowRoot.querySelector(
        ".lh-progress-tracker__step-content",
      );
      expect(stepContent).to.not.exist;
    });
  });

  describe("steps prop: ", async () => {
    const correctNumOfSteps = 5;
    const correctNumOfConnectors = 4;
    const incorrectNumOfSteps = 0;
    const incorrectNumOfConnectors = 0;

    it("should render with correct number of steps", async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${correctNumOfSteps}"></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll(
        "div.lh-progress-tracker__step",
      );
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll(
        "li.lh-progress-tracker__connector-wrapper",
      );

      expect(progressTrackerSteps.length).toEqual(correctNumOfSteps);
      expect(progressTrackerConnectors.length).toEqual(correctNumOfConnectors);
    });

    it("should render with at least two steps, if steps value is incorrect", async () => {
      const el = await fixture(html`
        <lh-progress-tracker
          steps="${incorrectNumOfSteps}"
        ></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll(
        "div.lh-progress-tracker__step",
      );
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll(
        "li.lh-progress-tracker__connector-wrapper",
      );

      expect(progressTrackerSteps.length).not.equal(incorrectNumOfSteps);
      expect(progressTrackerConnectors.length).not.equal(
        incorrectNumOfConnectors,
      );
      expect(progressTrackerSteps.length).toEqual(2);
      expect(progressTrackerConnectors.length).toEqual(1);
    });
  });

  describe("active-step prop: ", async () => {
    const steps = 5;
    const correctActiveStep = steps - 1;
    const incorrectActiveStep = steps + 1;

    it("should render with no active steps, if steps exists and has value of zero", async () => {
      const el = await fixture(html`
        <lh-progress-tracker
          steps="${steps}"
          active-step="0"
        ></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll(
        "li.lh-progress-tracker__step",
      );

      progressTrackerSteps.forEach((value) => {
        expect(value.className).not.toContain(
          "lh-progress-tracker--active-step",
        );
      });
    });

    it("should render with an appropriate active step, if steps exists", async () => {
      const el = await fixture(html`
        <lh-progress-tracker
          steps="${steps}"
          active-step="${correctActiveStep}"
        ></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll(
        "li.lh-progress-tracker__step",
      );

      progressTrackerSteps.forEach((value, key) => {
        if (key + 1 === correctActiveStep) {
          expect(value.className).toContain("lh-progress-tracker--active-step");
        } else {
          expect(value.className).not.toContain(
            "lh-progress-tracker--active-step",
          );
        }
      });
    });

    it("should not have active step, if active-step value is greater than steps value", async () => {
      const el = await fixture(html`
        <lh-progress-tracker
          steps="${steps}"
          active-step="${incorrectActiveStep}"
        ></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll(
        "li.lh-progress-tracker__step",
      );

      progressTrackerSteps.forEach((value) => {
        expect(value.className).not.toContain(
          "lh-progress-tracker--active-step",
        );
      });
    });
  });

  describe("step movement: ", async () => {
    it("should update active step when a new step is clicked", async () => {
      const el = (await fixture(html`
        <lh-progress-tracker steps="3" active-step="1"></lh-progress-tracker>
      `)) as ProgressTracker;

      const steps = el.shadowRoot.querySelectorAll(
        "div.lh-progress-tracker__step",
      );
      (steps[1] as HTMLElement).click();

      await el.updateComplete;

      const activeStep = el.shadowRoot.querySelector(
        ".lh-progress-tracker--active-step",
      );
      expect(activeStep).to.exist;
      expect(activeStep.getAttribute("aria-label")).to.equal(
        "current step 2 of 3",
      );
    });

    it("should emit a lh-click event with step number when clicked", async () => {
      const el = (await fixture(html`
        <lh-progress-tracker steps="3" active-step="1"></lh-progress-tracker>
      `)) as ProgressTracker;

      let eventDetail = null;
      el.addEventListener("lh-click", (e: Event) => {
        eventDetail = (e as CustomEvent).detail;
      });

      const steps = el.shadowRoot.querySelectorAll(
        "div.lh-progress-tracker__step",
      );
      (steps[1] as HTMLElement).click();

      await el.updateComplete;

      expect(eventDetail).to.not.be.null;
      expect((eventDetail as any).step).to.equal(2);
    });
  });

  describe("icon slot: ", async () => {
    it("icon should render when provided", async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3" active-step="1">
          <lh-icon slot="step-icon-1" name="confetti"></lh-icon>
        </lh-progress-tracker>
      `);

      const iconSlot = el.shadowRoot.querySelector('slot[name="step-icon-1"]');
      expect(iconSlot).to.exist;
    });

    it("should show default number when icon is not provided", async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="3" active-step="1"></lh-progress-tracker>
      `);

      const firstStep = el.shadowRoot.querySelector(
        "div.lh-progress-tracker__step",
      );

      const iconSlot = el.shadowRoot.querySelector('slot[name="step-icon-1"]');
      expect(iconSlot).not.to.exist;

      const defaultNumber = firstStep.querySelector("span");
      expect(defaultNumber).to.exist;
      expect(defaultNumber.textContent.trim()).to.equal("1");
    });
  });

  describe("complete prop: ", async () => {
    const steps = 5;

    it("should render all steps and connectors as complete, if complete value is true even when active-step is not defined", async () => {
      const el = await fixture(html`
        <lh-progress-tracker steps="${steps}" complete></lh-progress-tracker>
      `);
      const progressTrackerSteps = el.shadowRoot.querySelectorAll(
        "li.lh-progress-tracker__step",
      );
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll(
        "li.lh-progress-tracker__connector",
      );

      progressTrackerSteps.forEach((value) => {
        expect(value.className).toContain(
          "lh-progress-tracker__step lh-progress-tracker--complete",
        );
      });

      progressTrackerConnectors.forEach((value) => {
        expect(value.className).toContain(
          "lh-progress-tracker__step lh-progress-tracker--complete",
        );
      });
    });

    it("should render all steps and connectors as complete, if complete value is true and active-step is defined", async () => {
      const el = await fixture(html`
        <lh-progress-tracker
          steps="${steps}"
          active-step="3"
          complete
        ></lh-progress-tracker>
      `);
      const progressTrackerConnectors = el.shadowRoot.querySelectorAll(
        "li.lh-progress-tracker__connector",
      );

      progressTrackerConnectors.forEach((value) => {
        expect(value.className).toContain(
          "lh-progress-tracker__step lh-progress-tracker--complete",
        );
      });
    });
  });
});
