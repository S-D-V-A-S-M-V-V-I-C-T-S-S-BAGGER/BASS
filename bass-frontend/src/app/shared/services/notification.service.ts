import { Service } from '@angular/core';

export type Notification = NotificationInfo | NotificationError;
export type NotificationInfo = { kind: 'info'; title: string };
export type NotificationError = { kind: 'error'; title: string; rawError: unknown };

@Service()
export class NotificationService {
  public handleNotification(notification: Notification) {
    switch (notification.kind) {
      case 'error':
        this.handleError(notification);
        break;
      case 'info':
        this.handleInfo(notification);
        break;
    }
  }

  private handleInfo(info: NotificationInfo) {
    console.log(info.title);
  }

  private handleError(error: NotificationError) {
    console.log(error.title);
    console.error(error.rawError);
  }
}
