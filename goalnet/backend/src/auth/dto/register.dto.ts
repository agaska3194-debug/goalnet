import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator';

export class RegisterDto {
  @IsEmail({}, { message: 'Введите корректный email' })
  email: string;

  @IsString()
  @MinLength(3, { message: 'Имя пользователя должно быть минимум 3 символа' })
  @MaxLength(30, { message: 'Имя пользователя не должно превышать 30 символов' })
  @Matches(/^[a-zA-Z0-9_]+$/, { message: 'Имя пользователя может содержать только буквы, цифры и подчеркивания' })
  username: string;

  @IsString()
  @MinLength(8, { message: 'Пароль должен быть минимум 8 символов' })
  @MaxLength(100)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    message: 'Пароль должен содержать заглавную букву, строчную букву, цифру и специальный символ',
  })
  password: string;
}
