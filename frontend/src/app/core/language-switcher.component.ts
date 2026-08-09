import { ChangeDetectionStrategy, Component } from '@angular/core';
import { I18nService, AppLanguage } from './i18n.service';

@Component({
  selector: 'app-language-switcher', standalone: true,
  template: `<div class="language-switcher" aria-label="Language"><button type="button" [class.active]="i18n.language() === 'vi'" (click)="select('vi')">VI</button><button type="button" [class.active]="i18n.language() === 'en'" (click)="select('en')">EN</button></div>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitcherComponent {
  constructor(readonly i18n: I18nService) {}
  select(language: AppLanguage): void { this.i18n.setLanguage(language); }
}
