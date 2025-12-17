import "reflect-metadata";
import { User } from './user';
import { EmailValidator } from './email-validator';
import { MinLengthValidator } from './min-length-validator';
import { CompositeValidator } from './composite-validator';

class ValidationDemo {
  private emailValidator: EmailValidator;
  private minLengthValidator: MinLengthValidator;
  private userValidator: CompositeValidator<User>;

  constructor() {
    this.emailValidator = new EmailValidator();
    this.minLengthValidator = new MinLengthValidator();
    
    this.userValidator = new CompositeValidator<User>([
      this.emailValidator,
      this.minLengthValidator
    ]);
  }

  demonstrate(): void {
    console.log('-- Тест --\n');

    const testUsers = [
      new User('John Smith', 'john@.com'),
      new User('Jo', 'john@.com'),
      new User('John Smith', 'email'),
      new User('Al', 'email'),
      new User('Александр', 'alex@mail.ru')
    ];

    for (const user of testUsers) {
      this.validateUser(user);
    }
  }

  private validateUser(user: User): void {
    console.log(`Проверяем пользователя: ${user.toString()}`);
    
    try {
      const isValid = this.userValidator.validate(user);
      
      if (isValid) {
        console.log('Все проверки пройдены успешно!\n');
      } else {
        console.log('Обнаружены ошибки валидации:\n');
        
        const emailValid = this.emailValidator.validate(user);
        const nameValid = this.minLengthValidator.validate(user);
        
        if (!emailValid) console.log('Некорректный формат email');
        if (!nameValid) console.log('Имя должно содержать минимум 3 символа');
        console.log('');
      }
    } catch (error) {
      console.log(`Ошибка при валидации: ${error}\n`);
    }
  }
}

function main() {
  const demo = new ValidationDemo();
  demo.demonstrate();
}


main()