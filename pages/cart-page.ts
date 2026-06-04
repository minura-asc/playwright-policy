import { Page } from '@playwright/test';

let currentUser = null;
var itemCount = 0;

export class CartPage {
  constructor(private page: Page) {}
}