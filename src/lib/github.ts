export type NivelGithub = "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE";
export type NivelContribuicao = 0 | 1 | 2 | 3 | 4;

interface RespostaGithub {
  data: {
    user: {
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: Array<{
            contributionDays: Array<{ date: string; contributionLevel: NivelGithub }>;
          }>;
        };
      };
    };
  };
}

export interface SemanaContribuicao {
  dias: Array<{ data: string; nivel: NivelContribuicao }>;
}

const meses = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"] as const;

export function nivelDoGithub(level: NivelGithub): NivelContribuicao {
  return ({ NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 } as const)[level];
}

export function normalizarCalendario(resposta: RespostaGithub) {
  const calendario = resposta.data.user.contributionsCollection.contributionCalendar;
  const semanas: SemanaContribuicao[] = calendario.weeks.map(({ contributionDays }) => ({
    dias: contributionDays.map(({ date, contributionLevel }) => ({ data: date, nivel: nivelDoGithub(contributionLevel) })),
  }));
  const datas = semanas.flatMap(({ dias }) => dias.map(({ data }) => data));

  return {
    total: calendario.totalContributions,
    atualizadoEm: datas.sort().at(-1) ?? "",
    semanas,
  };
}

export function rotulosDeMes(semanas: SemanaContribuicao[]) {
  const encontrados = new Set<string>();
  const rotulos: Array<{ mes: (typeof meses)[number]; coluna: number }> = [];

  semanas.forEach((semana, coluna) => {
    for (const dia of semana.dias) {
      const indiceMes = Number(dia.data.slice(5, 7)) - 1;
      const mes = meses[indiceMes];
      if (mes && !encontrados.has(mes)) {
        encontrados.add(mes);
        rotulos.push({ mes, coluna });
      }
    }
  });

  return rotulos;
}
