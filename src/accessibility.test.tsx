import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

function openRoute(hash: string) {
  window.history.replaceState(null, "", hash);
  return render(<App />);
}

describe("accessibility and navigation regressions", () => {
  it("maintains sequential heading levels on the CV archive page", () => {
    openRoute("#/cv");
    const headings = within(screen.getByRole("main")).getAllByRole("heading");
    const levels = headings.map((heading) => Number(heading.tagName.slice(1)));

    expect(levels[0]).toBe(1);
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    expect(levels.filter((level) => level === 2)).toHaveLength(7);
    for (let index = 1; index < levels.length; index += 1) {
      expect(levels[index]).toBeLessThanOrEqual(levels[index - 1] + 1);
    }
    expect(screen.getByRole("heading", { level: 2, name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Publication" })).toBeInTheDocument();
  });

  it("normalizes trailing slashes in hash routes", () => {
    const workView = openRoute("#/work/");
    expect(screen.getByRole("heading", { level: 1, name: "Projects" })).toBeInTheDocument();
    workView.unmount();

    openRoute("#/blog/between-tides-and-twilight/");
    expect(screen.getByRole("heading", { level: 1, name: "Between Tides and Twilight" })).toBeInTheDocument();
  });

  it("keeps meta theme-color synchronized with light and dark paper tokens", () => {
    const meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.content = "#ffffff";
    document.head.append(meta);
    try {
      render(<App />);
      expect(meta).toHaveAttribute("content", "#ffffff");
      fireEvent.click(screen.getByRole("button", { name: "Switch to dark theme" }));
      expect(meta).toHaveAttribute("content", "#0a0a0a");
      fireEvent.click(screen.getByRole("button", { name: "Switch to light theme" }));
      expect(meta).toHaveAttribute("content", "#ffffff");
    } finally {
      meta.remove();
    }
  });

  it("closes the mobile navigation menu on outside pointer interaction", () => {
    render(<App />);
    const menuButton = screen.getByRole("button", { name: "Open navigation" });
    fireEvent.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");

    fireEvent.pointerDown(screen.getByRole("main"));
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("sets explicit dimensions and async decoding on non-LCP images", () => {
    const blogView = openRoute("#/blog/between-tides-and-twilight");
    const articleImages = within(screen.getByRole("article")).getAllByRole("img");
    expect(articleImages[0]).toHaveAttribute("fetchpriority", "high");
    expect(articleImages[0]).not.toHaveAttribute("loading", "lazy");
    for (const galleryImage of articleImages.slice(1)) {
      expect(galleryImage).toHaveAttribute("loading", "lazy");
      expect(galleryImage).toHaveAttribute("decoding", "async");
      expect(galleryImage).toHaveAttribute("width");
      expect(galleryImage).toHaveAttribute("height");
    }
    blogView.unmount();

    const expView = openRoute("#/experience");
    const hsbcLogo = screen.getByRole("img", { name: "HSBC" });
    expect(hsbcLogo).toHaveAttribute("decoding", "async");
    expect(hsbcLogo).toHaveAttribute("width");
    expect(hsbcLogo).toHaveAttribute("height");
    expView.unmount();

    openRoute("#/blog");
    const listImages = document.querySelectorAll<HTMLImageElement>(".blog-list img");
    expect(listImages.length).toBeGreaterThan(0);
    for (const cardImage of listImages) {
      expect(cardImage).toHaveAttribute("loading", "lazy");
      expect(cardImage).toHaveAttribute("decoding", "async");
      expect(cardImage).toHaveAttribute("width");
      expect(cardImage).toHaveAttribute("height");
    }
  });
});
