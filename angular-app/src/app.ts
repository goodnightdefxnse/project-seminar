import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ShopStore } from './store';
import { SiteHeader } from './components/site-header';
import { SiteFooter } from './components/site-footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SiteHeader, SiteFooter],
  template: '<site-header /><main><router-outlet /></main><site-footer />',
})
export class App {
  constructor() {
    void inject(ShopStore).load();
  }
}

