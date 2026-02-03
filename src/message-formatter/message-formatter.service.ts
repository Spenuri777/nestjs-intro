export class MessageFormatterService {
  format(message: string): string {
    return `[${new Date().toISOString()}] ${message}`;
  }
}
