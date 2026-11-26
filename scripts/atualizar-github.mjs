import { writeFile } from "node:fs/promises";

try {
  process.loadEnvFile?.(".env.local");
} catch {
  // O arquivo é opcional; o token também pode vir diretamente do ambiente.
}

const token = process.env.GITHUB_TOKEN;
const destino = new URL("../src/data/github-contribuicoes.json", import.meta.url);

if (!token) {
  console.warn("Aviso: GITHUB_TOKEN não configurado; mantendo github-contribuicoes.json existente.");
  process.exit(0);
}

const query = `query {
  user(login: "eduardo-Ciudad") {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionLevel
          }
        }
      }
    }
  }
}`;

const niveis = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };

try {
  const resposta = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-eduardo-ciudad" },
    body: JSON.stringify({ query }),
  });
  if (!resposta.ok) throw new Error(`GitHub respondeu ${resposta.status}`);
  const corpo = await resposta.json();
  if (corpo.errors?.length) throw new Error(corpo.errors.map(({ message }) => message).join("; "));

  const calendario = corpo.data.user.contributionsCollection.contributionCalendar;
  const semanas = calendario.weeks.map(({ contributionDays }) => ({
    dias: contributionDays.map(({ date, contributionLevel }) => ({ data: date, nivel: niveis[contributionLevel] })),
  }));
  const datas = semanas.flatMap(({ dias }) => dias.map(({ data }) => data)).sort();
  const normalizado = { total: calendario.totalContributions, atualizadoEm: datas.at(-1) ?? "", semanas };

  await writeFile(destino, `${JSON.stringify(normalizado, null, 2)}\n`, "utf8");
  console.log(`Contribuições do GitHub atualizadas: ${normalizado.total}.`);
} catch (erro) {
  console.warn(`Aviso: não foi possível atualizar o GitHub (${erro instanceof Error ? erro.message : String(erro)}); mantendo o JSON existente.`);
}
