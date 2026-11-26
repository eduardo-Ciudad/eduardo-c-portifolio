const meses = {
  jan: 0,
  fev: 1,
  mar: 2,
  abr: 3,
  mai: 4,
  jun: 5,
  jul: 6,
  ago: 7,
  set: 8,
  out: 9,
  nov: 10,
  dez: 11,
} as const;

export function parseDataPtBr(valor: string): Date {
  const correspondencia = /^(?:(\d{1,2}) )?([a-z]{3}) (\d{4})$/.exec(valor);

  if (!correspondencia) {
    throw new Error(`Data inválida: ${valor}`);
  }

  const [, diaInformado, mesInformado, anoInformado] = correspondencia;
  const mes = meses[mesInformado as keyof typeof meses];

  if (mes === undefined) {
    throw new Error(`Mês inválido: ${mesInformado}`);
  }

  const dia = diaInformado ? Number(diaInformado) : 1;
  const ano = Number(anoInformado);
  const data = new Date(Date.UTC(ano, mes, dia));

  if (
    data.getUTCFullYear() !== ano ||
    data.getUTCMonth() !== mes ||
    data.getUTCDate() !== dia
  ) {
    throw new Error(`Data inválida: ${valor}`);
  }

  return data;
}
