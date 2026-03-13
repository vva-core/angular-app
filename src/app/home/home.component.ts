import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet, NavigationEnd, ActivatedRoute, Router } from '@angular/router';
import { filter } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { HomeService } from '../services/home.service';
import { SidebarComponent } from './sidebar/sidebar.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  providers: [HomeService],
  imports: [RouterOutlet, SidebarComponent],
})
export class HomeComponent implements OnInit {
  private authService = inject(AuthService);
  private homeService = inject(HomeService);
  private router = inject(Router);

  title = signal('Dashboard');

  ngOnInit() {
    this.homeService.getWelcomeMessage();

    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => {
      const child = this.router.routerState.snapshot.root.firstChild?.firstChild;
      const routeTitle = child?.title;
      if (routeTitle) this.title.set(routeTitle as string);
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
