import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { priceLabel } from '../../../shared/catalog.js';
import { demoBonusCard, orderTotals } from '../../../shared/order.js';
import { ShopStore } from '../store';
import { CatalogStatus } from '../components/catalog-status';

@Component({
  selector: 'shop-cart',
  imports: [RouterLink, CatalogStatus],
  template: `
    <section class="wrap block cart">
      <div>
        <h1 class="heading">Shopping Cart</h1>
        <catalog-status />
        @if (shop.status() === 'ready' && !shop.cartLines().length) {<p class="status">Your cart is empty.</p>}
        @for (line of shop.cartLines(); track line.item.id) {
          <div class="line">
            @if (line.item.pictures[0]; as image) {<img [src]="image" [alt]="line.item.name">}
            @else {<span class="missing">—</span>}
            <a [routerLink]="['/product', line.item.id]"><strong>{{ line.item.name }}</strong><small>#{{ line.item.id }} · {{ priceLabel.format(line.item.price) }} each</small></a>
            <div class="count">
              <button type="button" [attr.aria-label]="'Decrease quantity: ' + line.item.name" (click)="shop.change(line.item.id, -1)">−</button>
              <output>{{ line.quantity }}</output>
              <button type="button" [attr.aria-label]="'Increase quantity: ' + line.item.name" (click)="shop.change(line.item.id, 1)">+</button>
            </div>
            <button type="button" class="plain" [attr.aria-label]="'Remove from cart: ' + line.item.name" (click)="shop.setQuantity(line.item.id, 0)">×</button>
          </div>
        }
      </div>
      <aside class="summary">
        <h2>Order Summary</h2>
        <form class="bonus" (submit)="$event.preventDefault(); applyBonus(bonusInput.value)">
          <label for="bonus-card">Your bonus card number</label>
          <div class="bonus-field">
            <input id="bonus-card" #bonusInput type="text" inputmode="numeric" placeholder="Enter Card Number"
              maxlength="6" autocomplete="off" aria-describedby="bonus-hint" (input)="clearBonus()">
            <button type="submit" class="btn outline" [disabled]="!shop.cartLines().length">Apply</button>
          </div>
          <p id="bonus-hint" class="summary-note">Demo card {{ demoBonusCard }} gives 10% off.</p>
          <p class="summary-note" role="status">{{ bonusMessage() }}</p>
        </form>
        <dl class="order-prices">
          <div><dt>Subtotal</dt><dd>{{ priceLabel.format(totals().subtotal) }}</dd></div>
          @if (totals().discount) {<div><dt>Bonus discount</dt><dd>−{{ priceLabel.format(totals().discount) }}</dd></div>}
          <div><dt>Estimated Tax</dt><dd>{{ priceLabel.format(totals().tax) }}</dd></div>
          <div><dt>Estimated shipping &amp; Handling</dt><dd>{{ priceLabel.format(totals().shipping) }}</dd></div>
          <div class="order-total"><dt>Total</dt><dd>{{ priceLabel.format(totals().total) }}</dd></div>
        </dl>
        <button class="btn checkout" type="button" [disabled]="!shop.cartLines().length" (click)="showCheckout()">
          Checkout
        </button>
        <p class="summary-note" role="status">{{ checkoutMessage() }}</p>
        <a class="continue-shopping" routerLink="/catalog">Continue Shopping</a>
      </aside>
    </section>
  `,
})
export class CartPage {
  readonly shop = inject(ShopStore);
  readonly priceLabel = priceLabel;
  readonly demoBonusCard = demoBonusCard;
  readonly bonusApplied = signal(false);
  readonly bonusMessage = signal('');
  readonly checkoutMessage = signal('');
  readonly totals = computed(() => orderTotals(this.shop.total(), this.bonusApplied()));

  clearBonus() {
    this.bonusApplied.set(false);
    this.bonusMessage.set('');
  }

  applyBonus(card: string) {
    const accepted = card.trim() === demoBonusCard;
    this.bonusApplied.set(accepted);
    this.bonusMessage.set(accepted ? 'Bonus discount applied.' : 'Enter the demo card number shown above.');
  }

  showCheckout() {
    this.checkoutMessage.set('Demo checkout. No order has been placed.');
  }
}

