import { Validator } from './abstract-validator';
import { MinLength, validateSync } from 'class-validator';

class UserForMinLengthValidation {
  @MinLength(3, { message: 'Имя должно содержать минимум 3 символа' })
  name: string;

  constructor(name: string) {
    this.name = name;
  }
}

export class MinLengthValidator extends Validator<any> {
  validate(entity: any): boolean {
    const validationObject = new UserForMinLengthValidation(entity.name);
    const errors = validateSync(validationObject);
    return errors.length === 0;
  }
}