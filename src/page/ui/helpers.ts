export function input(binding: string, attrs: Record<string, string>) {
  const label = attrs.label ? `<p .option-label>${attrs.label}</p>` : "";
  const type = attrs.type ? "" : "type='text'";
  delete attrs.label;
  const attrsStr = Object.entries(attrs)
    .map(([key, value]) => ` ${key}="${value}"`)
    .join(" ");
  return `
    ${label}
    <p .option-input>
      <input @${binding} ${type} name="${binding}" ${attrsStr} />
    </p>`;
}

export function select(binding: string, options: string[], attrs: Record<string, string>) {
  const label = attrs.label ? `<p>${attrs.label}</p>` : "";
  delete attrs.label;
  const attrsStr = Object.entries(attrs)
    .map(([key, value]) => ` ${key}="${value}"`)
    .join(" ");

  return `
    ${label}
    <p .option-input>
      <select @${binding} name="${binding}" ${attrsStr}>
        ${options
          .map((option) => {
            const [name, value] =
              option.length === 2 ? option : [option, option];
            return `<option value="${value}">${name}</option>`;
          })
          .join("")}
      </select>
    </p>`;
}