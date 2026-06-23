function resolveElements(target: any): HTMLElement[] {
  if (!target) return [];
  if (typeof target === "string") {
    return Array.from(document.querySelectorAll(target));
  }
  if (Array.isArray(target)) {
    const result: HTMLElement[] = [];
    target.forEach(t => {
      result.push(...resolveElements(t));
    });
    return result;
  }
  if (target instanceof NodeList) {
    return Array.from(target) as HTMLElement[];
  }
  if (target instanceof HTMLElement) {
    return [target];
  }
  return [];
}

export class SplitText {
  elements: HTMLElement[] = [];
  words: HTMLElement[] = [];
  chars: HTMLElement[] = [];
  lines: HTMLElement[] = [];
  originalHTMLs: Map<HTMLElement, string> = new Map();

  constructor(
    target: any,
    options: {
      type?: string;
      linesClass?: string;
      wordsClass?: string;
      charsClass?: string;
    } = {}
  ) {
    const type = options.type || "words,chars";
    const linesClass = options.linesClass || "split-line";
    const wordsClass = options.wordsClass || "split-word";
    const charsClass = options.charsClass || "split-char";

    this.elements = resolveElements(target);

    // Save original HTML for reversion
    this.elements.forEach(el => {
      this.originalHTMLs.set(el, el.innerHTML);
    });

    const allWords: HTMLElement[] = [];
    const allChars: HTMLElement[] = [];

    this.elements.forEach(el => {
      const words: HTMLElement[] = [];
      const chars: HTMLElement[] = [];

      function processNode(node: Node) {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent || "";
          if (!text.trim()) {
            return [document.createTextNode(text)];
          }

          const fragment = document.createDocumentFragment();
          const parts = text.split(/(\s+)/);

          parts.forEach(part => {
            if (/\s+/.test(part)) {
              fragment.appendChild(document.createTextNode(part));
            } else if (part.length > 0) {
              const wordSpan = document.createElement("span");
              wordSpan.className = wordsClass;
              wordSpan.style.display = "inline-block";
              wordSpan.style.position = "relative";
              words.push(wordSpan);
              allWords.push(wordSpan);

              if (type.includes("chars")) {
                for (let i = 0; i < part.length; i++) {
                  const charSpan = document.createElement("span");
                  charSpan.className = charsClass;
                  charSpan.style.display = "inline-block";
                  charSpan.style.position = "relative";
                  charSpan.textContent = part[i];
                  chars.push(charSpan);
                  allChars.push(charSpan);
                  wordSpan.appendChild(charSpan);
                }
              } else {
                wordSpan.textContent = part;
              }
              fragment.appendChild(wordSpan);
            }
          });
          return Array.from(fragment.childNodes);
        } else {
          const childNodes = Array.from(node.childNodes);
          const newChildren: Node[] = [];
          childNodes.forEach(child => {
            const processed = processNode(child);
            newChildren.push(...processed);
          });

          node.textContent = "";
          newChildren.forEach(child => node.appendChild(child));
          return [node];
        }
      }

      const childNodes = Array.from(el.childNodes);
      const newChildren: Node[] = [];
      childNodes.forEach(child => {
        newChildren.push(...processNode(child));
      });
      el.textContent = "";
      newChildren.forEach(child => el.appendChild(child));

      // Now, group into lines if requested
      if (type.includes("lines")) {
        const lineGroups: HTMLElement[][] = [];
        let currentGroup: HTMLElement[] = [];
        let currentTop = -9999;

        words.forEach(word => {
          const rect = word.getBoundingClientRect();
          const top = rect.top;

          if (Math.abs(top - currentTop) > 6) {
            if (currentGroup.length > 0) {
              lineGroups.push(currentGroup);
            }
            currentGroup = [word];
            currentTop = top;
          } else {
            currentGroup.push(word);
          }
        });
        if (currentGroup.length > 0) {
          lineGroups.push(currentGroup);
        }

        lineGroups.forEach(group => {
          const firstWord = group[0];
          const lastWord = group[group.length - 1];
          const parent = firstWord.parentNode;
          if (parent) {
            const lineSpan = document.createElement("div");
            lineSpan.className = linesClass;
            lineSpan.style.position = "relative";

            parent.insertBefore(lineSpan, firstWord);

            let current: Node | null = firstWord;
            const nodesToMove: Node[] = [];
            while (current && current !== lastWord.nextSibling) {
              nodesToMove.push(current);
              current = current.nextSibling;
            }
            nodesToMove.forEach(node => {
              lineSpan.appendChild(node);
            });
            this.lines.push(lineSpan);
          }
        });
      }
    });

    this.words = allWords;
    this.chars = allChars;
  }

  revert() {
    this.elements.forEach(el => {
      const originalHTML = this.originalHTMLs.get(el);
      if (originalHTML !== undefined) {
        el.innerHTML = originalHTML;
      }
    });
  }
}
