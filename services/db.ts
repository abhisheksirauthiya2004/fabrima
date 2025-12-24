
import { Product, User } from '../types';

class StorageDB {
  private PRODUCTS_KEY = 'fabrima_products';
  private USERS_KEY = 'fabrima_users';
  private VENDORS_KEY = 'fabrima_vendors';

  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(this.PRODUCTS_KEY)) {
      // Products are typically static for the clone but can be extended
      localStorage.setItem(this.PRODUCTS_KEY, JSON.stringify([]));
    }
  }

  // User Management
  saveUser(user: Partial<User>) {
    const users = this.getUsers();
    users.push(user as User);
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  getUsers(): User[] {
    const data = localStorage.getItem(this.USERS_KEY);
    return data ? JSON.parse(data) : [];
  }

  // Vendor Management
  saveVendor(vendor: any) {
    const vendors = this.getVendors();
    vendors.push(vendor);
    localStorage.setItem(this.VENDORS_KEY, JSON.stringify(vendors));
  }

  getVendors(): any[] {
    const data = localStorage.getItem(this.VENDORS_KEY);
    return data ? JSON.parse(data) : [];
  }

  // Cart Management is handled in App.tsx but could be here
}

export const db = new StorageDB();
