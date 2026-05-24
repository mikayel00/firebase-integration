import { cert, initializeApp, ServiceAccount } from 'firebase-admin/app';
import { Injectable } from '@nestjs/common';
import type { App } from 'firebase-admin/app';

@Injectable()
export class FirebaseService {
  private app: App;

  constructor() {
    const credentials: ServiceAccount = {
      // Add here credentials from SDK config file
      projectId: '',
      clientEmail: '',
      privateKey: '',
    };

    this.app = initializeApp({
      credential: cert(credentials),
    });
  }
}
