import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { NavigationCancel, NavigationEnd, NavigationError, NavigationStart, RouterOutlet, Router } from '@angular/router';
import { LoadingSpinnerComponent } from './shared/components/loading-spinner/loading-spinner.component';
import { isPlatformBrowser } from '@angular/common';
import { LoadingService } from './core/services/loading.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoadingSpinnerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'fresh-cart';
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);
  private loadingService = inject(LoadingService);

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.setupRouterLoading();
    }
  }

  private setupRouterLoading(): void {
    this.router.events.pipe(
      filter(event => 
        event instanceof NavigationStart || 
        event instanceof NavigationEnd || 
        event instanceof NavigationCancel || 
        event instanceof NavigationError
      )
    ).subscribe(event => {
      if (event instanceof NavigationStart) {
        this.loadingService.show();
      } else {
        this.loadingService.hide();
      }
    });
  }
}
