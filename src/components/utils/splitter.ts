// Lightweight text splitter (replaces gsap-trial/SplitText).
// Unlike a plain innerText split, it walks the DOM and only wraps text nodes,
// so markup such as <br>, <b>, <span> and nested <div>s is preserved.

export type SplitElement = HTMLElement & { _originalHTML?: string };

type Mode = "chars" | "words";

function wrapTextNode(node: Text, mode: Mode, out: HTMLElement[]) {
  const text = node.textContent ?? "";
  if (!text.trim()) return;
  const frag = document.createDocumentFragment();

  if (mode === "chars") {
    for (const c of text) {
      if (c === " " || c === "\n" || c === "\t") {
        frag.appendChild(document.createTextNode(" "));
        continue;
      }
      const span = document.createElement("span");
      span.className = "split-char";
      span.style.display = "inline-block";
      span.textContent = c;
      frag.appendChild(span);
      out.push(span);
    }
  } else {
    text.split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(" "));
        return;
      }
      const outer = document.createElement("span");
      outer.className = "split-word";
      outer.style.display = "inline-block";
      outer.style.overflow = "hidden";
      outer.style.verticalAlign = "top";
      const inner = document.createElement("span");
      inner.className = "split-word-inner";
      inner.style.display = "inline-block";
      inner.textContent = part;
      outer.appendChild(inner);
      frag.appendChild(outer);
      out.push(inner);
    });
  }
  node.replaceWith(frag);
}

function walk(el: Node, mode: Mode, out: HTMLElement[]) {
  Array.from(el.childNodes).forEach((child) => {
    if (child.nodeType === Node.TEXT_NODE) {
      wrapTextNode(child as Text, mode, out);
    } else if (child.nodeType === Node.ELEMENT_NODE) {
      walk(child, mode, out);
    }
  });
}

/** Splits an element in place. Safe to call repeatedly: it restores the original markup first. */
export function split(el: SplitElement, mode: Mode): HTMLElement[] {
  if (el._originalHTML === undefined) {
    el._originalHTML = el.innerHTML;
  } else {
    el.innerHTML = el._originalHTML;
  }
  const out: HTMLElement[] = [];
  walk(el, mode, out);
  return out;
}

export function splitSelector(selector: string, mode: Mode): HTMLElement[] {
  const el = document.querySelector<SplitElement>(selector);
  return el ? split(el, mode) : [];
}
