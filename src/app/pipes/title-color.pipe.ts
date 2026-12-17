import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'titleColor' })
export class TitleColorPipe implements PipeTransform {
  transform(value: string): string {
    return value.length > 10 ? '#a13330' : '#17664a';
  }
}
