import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ProfilePhoto } from "@/components/ProfilePhoto";

describe("ProfilePhoto", () => {
  it("usa a foto WebP otimizada", () => {
    render(<ProfilePhoto />);
    const src = screen.getByRole("img", { name: "Eduardo Ciudad" }).getAttribute("src");
    const caminho = src?.startsWith("/") && !src.startsWith("/_next/") ? src : new URL(src ?? "", "http://localhost").searchParams.get("url");
    expect(caminho).toBe("/img/foto-perfil-240.webp");
  });

  it("mostra o fallback EC quando a imagem falha", () => {
    render(<ProfilePhoto />);
    fireEvent.error(screen.getByRole("img", { name: "Eduardo Ciudad" }));

    expect(screen.queryByRole("img", { name: "Eduardo Ciudad" })).not.toBeInTheDocument();
    expect(screen.getByText("EC")).toHaveAttribute("aria-hidden", "false");
  });
});
