import { Validator } from './abstract-validator';

export class CompositeValidator<T> extends Validator<T> {
  private validators: Validator<T>[] = [];

  constructor(validators: Validator<T>[] = []) {
    super();
    this.validators = validators;
  }

  validate(entity: T): boolean {
    if (this.validators.length === 0) {
      return true;
    }

    return this.validators.every(validator => validator.validate(entity));
  }
}