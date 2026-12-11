import { Service, signal } from '@angular/core';

@Service()
export class SidenavService {
  public readonly sidenavClosed = signal(false);
}
