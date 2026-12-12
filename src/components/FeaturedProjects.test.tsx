import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { projects } from "../data/portfolio";
import { dictionaries, locales, translate } from "../i18n";
import { FeaturedProjects } from "./FeaturedProjects";

describe("Selected projects", () => {
  it("cycles each preview independently and keeps live and source links separate", () => {
    render(<FeaturedProjects locale="en" />);
    const city = screen.getByRole("button", { name: "Next city" });
    const receipt = screen.getByRole("button", { name: "Next receipt" });
    fireEvent.click(city);
    expect(city).toHaveAccessibleDescription(/2 \/ 3 · Shanghai/);
    expect(receipt).toHaveAccessibleDescription(/Blue Bottle Coffee.*¥641/);
    fireEvent.keyDown(receipt, { key: "ArrowLeft" });
    expect(receipt).toHaveAccessibleDescription(/Sapporo Kani-ya.*¥9,944/);
    fireEvent.keyDown(receipt, { key: "ArrowRight" });
    expect(receipt).toHaveAccessibleDescription(/1 \/ 3 · Blue Bottle Coffee/);
    for (const project of projects.slice(0, 3)) {
      const card = within(screen.getByRole("article", { name: project.title }));
      expect(card.getByRole("link", { name: /Visit project/ })).toHaveAttribute("href", project.liveUrl);
      expect(card.getByRole("link", { name: /Source code/ })).toHaveAttribute("href", project.repositoryUrl);
    }
  });

  it("keeps the current revision when the visitor switches language and can start over", () => {
    const view = render(<FeaturedProjects locale="en" />);
    const prompt = screen.getByRole("button", { name: "Refine prompt" });
    fireEvent.click(prompt);
    expect(prompt).toHaveAccessibleDescription(/¥10,000 a day/);
    fireEvent.click(prompt);
    expect(prompt).toHaveAccessibleName("Start over");
    view.rerender(<FeaturedProjects locale="zh" />);
    expect(prompt).toHaveAccessibleDescription(/3 \/ 3 · 京都/);
    fireEvent.click(prompt);
    expect(prompt).toHaveAccessibleName(translate("zh", "Refine prompt"));
    expect(prompt).toHaveAccessibleDescription(/1 \/ 3/);
  });

  it("has localized descriptions and controls throughout each preview", () => {
    for (const { code } of locales) {
      if (code === "en") continue;
      const view = render(<FeaturedProjects locale={code} />);
      const strings = new Set(Object.values(dictionaries[code]));
      for (const summary of view.container.querySelectorAll("p")) {
        expect(strings.has(summary.textContent)).toBe(true);
      }
      for (const project of projects.slice(0, 3)) {
        const card = within(screen.getByRole("article", { name: project.title }));
        const button = card.getByRole("button");
        for (let i = 0; i < 3; i++) {
          const action = button.querySelector(".preview-action")!;
          expect(strings.has(action.textContent)).toBe(true);
          if (project.id !== "japan-receipt-journal") {
            const caption = document.getElementById(button.getAttribute("aria-describedby")!)!;
            expect(strings.has(caption.textContent.split(" · ")[1])).toBe(true);
          }
          fireEvent.click(button);
        }
      }
      view.unmount();
    }
  });
});
