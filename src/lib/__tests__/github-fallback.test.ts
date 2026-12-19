import { afterEach, describe, expect, it, vi } from "vitest";
import { buscarContribuicoesGithub, GITHUB_REVALIDATE_SECONDS } from "@/lib/github";

describe("fallback do GitHub", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("mantém o último calendário válido quando a API falha", async () => {
    vi.stubEnv("GITHUB_TOKEN", "token-de-teste");
    const fetchMock = vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("indisponível"));

    const dados = await buscarContribuicoesGithub();

    expect(dados.total).toBe(4968);
    expect(fetchMock).toHaveBeenCalledWith("https://api.github.com/graphql", expect.objectContaining({ next: { revalidate: GITHUB_REVALIDATE_SECONDS } }));
  });
});
