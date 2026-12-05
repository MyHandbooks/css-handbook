import { Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs/operators';
import { ThemeService } from '../../services/theme.service';
import { findNavigationContext } from '../../configs/navigation';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  protected readonly themeService = inject(ThemeService);
  private readonly router = inject(Router);

  private readonly currentPath = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.extractPath(this.router.url)),
      startWith(this.extractPath(this.router.url)),
    ),
    { initialValue: this.extractPath(this.router.url) },
  );

  protected readonly navContext = computed(() => findNavigationContext(this.currentPath()));

  private extractPath(url: string): string {
    return url.split('?')[0].split('#')[0].replace(/^\//, '') || 'introduction';
  }
}
