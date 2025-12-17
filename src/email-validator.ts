import { Validator } from './abstract-validator';
import { validateSync, IsEmail} from 'class-validator';

class UserForEmailValidation {
  @IsEmail({}, { message: 'Некорректный формат email' })
  email: string;

  constructor(email: string) {
    this.email = email;
  }
}

export class EmailValidator extends Validator<any> {
  validate(entity: any): boolean {
    const validationObject = new UserForEmailValidation(entity.email);
    const errors = validateSync(validationObject);
    return errors.length === 0;
  }
}