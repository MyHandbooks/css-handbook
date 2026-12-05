import { Component, ElementRef, ViewChild, signal, computed, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { NAVIGATION_CONFIG, findNavigationContext } from '../../configs/navigation';
import { filter, map, startWith } from 'rxjs/operators';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Header, Footer],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {
  @ViewChild('contentArea') private contentArea?: ElementRef<HTMLElement>;

  private readonly router = inject(Router);

  protected readonly searchQuery = signal<string>('');
  protected readonly isSidebarOpen = signal<boolean>(false);

  private readonly currentPath = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(() => this.extractPath(this.router.url)),
      startWith(this.extractPath(this.router.url)),
    ),
    { initialValue: this.extractPath(this.router.url) },
  );

  protected readonly navContext = computed(() => findNavigationContext(this.currentPath()));

  protected readonly filteredMenu = computed(() => {
    const query = this.searchQuery().toLowerCase().trim();

    if (!query) {
      return NAVIGATION_CONFIG;
    }

    return NAVIGATION_CONFIG.map((section) => {
      const filteredItems = section.items.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.id.includes(query) ||
          item.keywords.some((k) => k.toLowerCase().includes(query)),
      );

      return {
        ...section,
        items: filteredItems,
      };
    }).filter((section) => section.items.length > 0);
  });

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe(() => {
        this.isSidebarOpen.set(false);
        this.contentArea?.nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
      });
  }

  protected onSearchInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  protected toggleSidebar(): void {
    this.isSidebarOpen.update((open) => !open);
  }

  protected closeSidebar(): void {
    this.isSidebarOpen.set(false);
  }

  private extractPath(url: string): string {
    return url.split('?')[0].split('#')[0].replace(/^\//, '') || 'introduction';
  }
}
