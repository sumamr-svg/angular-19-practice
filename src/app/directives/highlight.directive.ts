import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  Renderer2,
  SimpleChanges,
} from '@angular/core';

@Directive({ selector: '[appHighlight]' })
export class HighlightDirective implements OnChanges {
  @Input('appHighlight') highlight: boolean | '' | undefined;

  constructor(private el: ElementRef, private r: Renderer2) {}

  ngOnChanges(changes: SimpleChanges) {
    const enabled = !!this.highlight;
    if (enabled) {
      this.r.setStyle(
        this.el.nativeElement,
        'background-color',
        'rgba(255,235,59,0.2)'
      );
      this.r.setStyle(this.el.nativeElement, 'border-radius', '6px');
    } else {
      this.r.removeStyle(this.el.nativeElement, 'background-color');
    }
  }
}
