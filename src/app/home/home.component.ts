import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { HttpClient } from '@angular/common/http';
import { HomeService } from '../services/home.service';
import { NgComponentOutlet } from '../../../node_modules/@angular/common/types/_common_module-chunk';
import { ɵEmptyOutletComponent } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  providers: [HomeService],
  imports: [ɵEmptyOutletComponent],
})
export class HomeComponent implements OnInit {
  private authService = inject(AuthService);
  private homeService = inject(HomeService);

  ngOnInit() {
    this.homeService.getWelcomeMessage();
  }

  logout(): void {
    this.authService.logout();
  }
}
