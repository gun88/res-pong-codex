import {DOCUMENT} from '@angular/common';
import {Directive, ElementRef, inject, Input} from '@angular/core';

@Directive({
  selector: '[resPongEventHtml]',
  standalone: true
})
export class EventHtmlDirective {
  private readonly document = inject(DOCUMENT);
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);

  @Input() set resPongEventHtml(html: string | null | undefined) {
    const container = this.element.nativeElement;
    container.replaceChildren();
    if (!html) {
      return;
    }

    const template = this.document.createElement('template');
    template.innerHTML = html;

    // Scripts parsed through innerHTML are inert. Recreate them before attaching
    // the fragment so the browser executes event-specific JavaScript.
    for (const inertScript of Array.from(template.content.querySelectorAll('script'))) {
      const script = this.document.createElement('script');
      for (const attribute of Array.from(inertScript.attributes)) {
        script.setAttribute(attribute.name, attribute.value);
      }
      script.textContent = inertScript.textContent;
      inertScript.replaceWith(script);
    }

    container.appendChild(template.content);
  }
}
