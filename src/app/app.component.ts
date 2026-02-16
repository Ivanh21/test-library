import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TranslateModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {

  lastLang: string = "";

  constructor(private translate: TranslateService) {
  }
  ngOnInit(): void {
    const savedLang = sessionStorage.getItem('app_lang');
    const langToUse = savedLang ?? 'en';

    this.lastLang = langToUse;

    this.translate.setDefaultLang('en');
    this.translate.use(langToUse);

  }
 

  changeLang(lang: string) {
    this.translate.reloadLang(lang);
    this.translate.use(lang);

    this.lastLang = lang;
    sessionStorage.setItem('app_lang', lang); 
  }
}
