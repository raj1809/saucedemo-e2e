import { Header } from '../components/Header.js';

export class BasePage {
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
  }
}
