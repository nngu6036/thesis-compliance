import { Directive, ElementRef, OnDestroy, effect } from '@angular/core';
import { I18nService } from './i18n.service';

@Directive({ selector: '[appTranslate]', standalone: true })
export class TranslateDirective implements OnDestroy {
  private readonly textSource = new WeakMap<Text, string>();
  private readonly attributeSource = new WeakMap<Element, Map<string, string>>();
  private readonly observer = new MutationObserver(() => this.translateTree());
  private translating = false;

  constructor(private readonly element: ElementRef<HTMLElement>, private readonly i18n: I18nService) {
    this.observer.observe(element.nativeElement, { childList: true, subtree: true, characterData: true });
    effect(() => { this.i18n.language(); queueMicrotask(() => this.translateTree()); });
  }

  ngOnDestroy(): void { this.observer.disconnect(); }

  private translateTree(): void {
    if (this.translating) return;
    this.translating = true;
    this.observer.disconnect();
    const walker = document.createTreeWalker(this.element.nativeElement, NodeFilter.SHOW_TEXT);
    let node: Node | null;
    while ((node = walker.nextNode())) {
      const text = node as Text;
      const raw = this.textSource.get(text) ?? text.data;
      this.textSource.set(text, raw);
      const trimmed = raw.trim();
      if (trimmed) text.data = raw.replace(trimmed, this.i18n.translate(trimmed));
    }
    for (const element of Array.from(this.element.nativeElement.querySelectorAll('*'))) {
      const sources = this.attributeSource.get(element) ?? new Map<string, string>();
      for (const name of ['placeholder', 'title', 'aria-label']) {
        const current = element.getAttribute(name); if (current === null) continue;
        if (!sources.has(name)) sources.set(name, current);
        element.setAttribute(name, this.i18n.translate(sources.get(name)!));
      }
      this.attributeSource.set(element, sources);
    }
    this.observer.observe(this.element.nativeElement, { childList: true, subtree: true, characterData: true });
    this.translating = false;
  }
}
