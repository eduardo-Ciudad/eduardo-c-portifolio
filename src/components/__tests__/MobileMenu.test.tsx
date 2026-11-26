import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MobileMenu } from "@/components/MobileMenu";

describe("MobileMenu", () => {
  it("remove o atributo open ao clicar em um link", () => {
    const { container } = render(<MobileMenu links={[["Sobre", "#sobre"]]} />);
    const details = container.querySelector("details");

    details?.setAttribute("open", "");
    expect(details).toHaveAttribute("open");

    fireEvent.click(screen.getByRole("link", { name: "Sobre" }));

    expect(details).not.toHaveAttribute("open");
  });
});
