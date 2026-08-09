import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateDirective } from './core/translate.directive';

@Component({
  selector: 'app-root', standalone: true, imports: [RouterOutlet, TranslateDirective],
  template: '<div appTranslate><router-outlet /></div>', changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {}
