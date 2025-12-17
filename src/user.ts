export class User {
  constructor(
    public name: string,
    public email: string
  ) {}

  toString(): string {
    return `User{name: "${this.name}", email: "${this.email}"}`;
  }
}