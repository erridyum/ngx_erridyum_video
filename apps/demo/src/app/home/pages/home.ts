import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { DEMO_GROUPS } from '../../constants/demo-groups.constants';
import { NPM_PACKAGE_URL } from '../../constants/project-links.constants';
import { SITE_NAME } from '../../constants/site.constants';
import type { DemoEntry } from '../../interfaces/demo-entry.interface';
import type { DemoGroupId } from '../../types/demo-group-id.type';
import { LocaleService } from '../../i18n/services/locale.service';
import { CodeSnippetComponent } from '../../components/code-snippet/code-snippet';
import { SeoService } from '../../services/seo.service';
import { LANDING_CONTENT } from '../constants/landing-content.constants';
import type { LandingContent } from '../interfaces/landing-content.interface';

/**
 * Главная-витрина сайта: что это за библиотеки, из каких пакетов состоят
 * и быстрый старт. Каталог примеров живёт в разделе `/docs`.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-home',
  imports: [CodeSnippetComponent, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly groups = DEMO_GROUPS;
  protected readonly i18n = inject(LocaleService);
  private readonly seo = inject(SeoService);

  protected readonly content = computed<LandingContent>(
    () => LANDING_CONTENT[this.i18n.locale()],
  );

  constructor() {
    effect(() => {
      const content = this.content();

      const title = content.heroTitle
        .map((line) => line.parts.map((part) => part.text).join(''))
        .join(' ');

      this.seo.apply({
        title: `${title} — ${SITE_NAME}`,
        description: content.heroSubtitle.join(' '),
        type: 'website',
      });
    });
  }

  protected demoTitle(demo: DemoEntry): string {
    return demo.titleKey ? this.i18n.t(demo.titleKey) : demo.title;
  }

  protected readonly installCode =
    'npm install @erridyum/ngx-video-core @erridyum/ngx-video-controls';

  protected readonly usageCode = [
    "import { Component, inject } from '@angular/core';",
    "import { VideoDirective, VideoService } from '@erridyum/ngx-video-core';",
    "import { PlayButtonComponent } from '@erridyum/ngx-video-controls';",
    '',
    '@Component({',
    "  selector: 'app-player',",
    '  imports: [VideoDirective, PlayButtonComponent],',
    '  template: `',
    '    <video ngxVideo [src]="src" playsinline></video>',
    '    <ngx-play-button [state]="video.state()" (toggle)="video.toggle()" />',
    '  `,',
    '})',
    'export class PlayerComponent {',
    '  readonly video = inject(VideoService);',
    "  readonly src = 'https://example.com/video.mp4';",
    '}',
  ].join('\n');

  protected link(path: string): string {
    return `/${this.i18n.locale()}/${path}`;
  }

  protected packageNpmUrl(pkg: string): string {
    return `${NPM_PACKAGE_URL}/${pkg}`;
  }

  protected packageDescription(id: DemoGroupId): string {
    return this.content().packageDescriptions[id];
  }
}
