export function createElement(type: string, text: string, classNames = []) {
  const el = document.createElement(type);

  switch (type) {
    case "input":
      el.setAttribute("value", text);
      break;

    case "img":
      el.setAttribute("src", text);
      break;

    default:
      el.appendChild(document.createTextNode(text));
      break;
  }

  el.classList.add(...classNames);
  return el;
}

export function setupEventHandler(
  selector: string,
  event: string,
  callback: (e: Event) => void,
) {
  const el =
    typeof selector === "string" ? document.querySelector(selector) : selector;

  el!.addEventListener(event, (e) => callback(e));
}

export function createSelect(value: string, options: string[], classes = []) {
  const select = document.createElement("select");

  options.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.text = value;
    select.appendChild(option);
  });

  select.setAttribute("value", value);
  select.value = value;
  select.classList.add(...classes);

  return select;
}

export function emptyNode(node: HTMLElement) {
  while (node.hasChildNodes()) {
    node.removeChild(node.firstChild!);
  }
}

export function hasClass(el: HTMLElement, className: string) {
  return el.classList.contains(className);
}

export function downloadFile(content: string, type: string, filename: string) {
  const file = new Blob([content], { type });
  const href = URL.createObjectURL(file);

  const a = document.createElement("a");
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(href);
}

export function setText(domNode: HTMLElement, text: string) {
  domNode.textContent = text;
}

export function prependLine(domNode: HTMLElement, text: string) {
  const span = document.createElement("span");
  span.textContent = text;
  const br = document.createElement("br");
  domNode.insertBefore(br, domNode.firstChild);
  domNode.insertBefore(span, domNode.firstChild);
}
