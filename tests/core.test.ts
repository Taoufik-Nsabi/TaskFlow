import '@angular/compiler';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CartService } from '../src/app/services/cart.service';
import { TaskComponent } from '../src/app/task/task';
import { HeaderComponent } from '../src/app/header/header';
import { TitleColorPipe } from '../src/app/pipes/title-color.pipe';

test('task state rejects blanks, counts additions and clears items', () => {
  const page = new TaskComponent();
  assert.equal(page.addTask('   '), false);
  assert.equal(page.addTask('Read'), true);
  page.addTask('Write notes');
  assert.equal(page.count(), 2);
  assert.deepEqual(page.tasks().map(task => task.title), ['Read', 'Write notes']);
  page.removeTask(page.tasks()[0].id);
  assert.equal(page.count(), 1);
  page.clearTasks();
  assert.equal(page.count(), 0);
});

test('a header can be renamed, removed and restored', () => {
  const header = new HeaderComponent();
  header.removeTitle();
  assert.equal(header.title(), 'TaskFlow');
  header.rename();
  assert.equal(header.renamed(), true);
  header.removeTitle();
  assert.equal(header.title(), '');
  header.restoreTitle();
  assert.equal(header.title(), 'TaskFlow');
});

test('cart computes total with multiple quantities and resets', () => {
  const cart = new CartService();
  const product = { id: 1, name: 'Mouse', price: 90, category: 'Accessories' };
  cart.add(product);
  cart.add(product);
  cart.add({ id: 2, name: 'Keyboard', price: 390, category: 'Accessories' });
  assert.equal(cart.quantity(), 3);
  assert.equal(cart.total(), 570);
  cart.clear();
  assert.equal(cart.quantity(), 0);
  assert.equal(cart.total(), 0);
});

test('custom pipe distinguishes long task titles', () => {
  const pipe = new TitleColorPipe();
  assert.equal(pipe.transform('1234567890'), '#17664a');
  assert.equal(pipe.transform('12345678901'), '#a13330');
});
