import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { featuredProjects, projects } from "../data/portfolio";
import { dictionaries, locales, translate } from "../i18n";
import { FeaturedProjects } from "./FeaturedProjects";
import { ProjectGrid } from "./ProjectGrid";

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
    for (const project of featuredProjects) {
      const card = within(screen.getByRole("article", { name: project.title }));
      expect(card.getByRole("link", { name: /Visit project/ })).toHaveAttribute("href", project.liveUrl);
      expect(card.getByRole("link", { name: /Source code/ })).toHaveAttribute("href", project.repositoryUrl);
    }
  });

  it("keeps the MTR signs, route and accessible stop in sync", () => {
    const view = render(<FeaturedProjects locale="en" />);
    const card = screen.getByRole("button", { name: "Next stop" });
    const badge = card.querySelector(".transit-sign use")?.getAttribute("href");
    expect(badge).toBeTruthy();
    expect(card.querySelector(".transit-train use")).toHaveAttribute("href", badge);

    for (const [code, name, english] of [
      ["CEN", "中環", "Central"],
      ["ADM", "金鐘", "Admiralty"],
      ["WAC", "灣仔", "Wan Chai"],
    ]) {
      expect(card.querySelector(".transit-station")).toHaveTextContent(name + english);
      expect(card.querySelector('.transit-stop[data-current="true"]')).toHaveTextContent(code);
      expect(card).toHaveAccessibleDescription(new RegExp(english));
      fireEvent.click(card);
    }

    view.rerender(<FeaturedProjects locale="zh" />);
    expect(card).toHaveAccessibleName("下一站");
    expect(card).toHaveAccessibleDescription("1 / 3 · 中环");
    expect(card.querySelector(".transit-station")).toHaveTextContent("中環Central");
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

  it("gives every project a working preview, including the source-only research project", () => {
    render(<ProjectGrid locale="en" />);
    for (const project of projects) {
      const card = within(screen.getByRole("article", { name: project.title }));
      const button = card.getByRole("button");
      expect(button).toHaveAccessibleDescription(/^1 \/ 3/);
      fireEvent.click(button);
      expect(button).toHaveAccessibleDescription(/^2 \/ 3/);
      fireEvent.keyDown(button, { key: "ArrowRight" });
      expect(button).toHaveAccessibleDescription(/^3 \/ 3/);
      fireEvent.click(button);
      expect(button).toHaveAccessibleDescription(/^1 \/ 3/);
      expect(card.getAllByRole("link")).toHaveLength(project.liveUrl ? 2 : 1);
    }
  });

  it("has localized descriptions and controls throughout each preview", () => {
    for (const { code } of locales) {
      if (code === "en") continue;
      const view = render(<ProjectGrid locale={code} />);
      const strings = new Set(Object.values(dictionaries[code]));
      for (const summary of view.container.querySelectorAll(".project-card p")) {
        expect(strings.has(summary.textContent)).toBe(true);
      }
      for (const project of projects) {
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
