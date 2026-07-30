const { calculateTotal } = require('./card');
const { applyDiscount } = require('./card');

test('sumar todos los items (3) y dar precion final', () => {
  expect(calculateTotal([10,20,30])).toBe(60);
});

test('sumar todos los items (2) y dar precion final', () => {
  expect(calculateTotal([5,5])).toBe(10);
});

test('aplicar 10% de descuento en compras de 100', () => {
  expect(applyDiscount(100, 10)).toBe(90);
});

test('aplicar 50% de descuento en compras de 200', () => {
  expect(applyDiscount(200, 50)).toBe(100);
});

//Paso 3 ---- Si no hay items deberia dar 0 ya que el carrito esta vacio
test('dar un valor de 0 si no hay items para sumar', () => {
  expect(calculateTotal([])).toBe(0);
});

test('dar el valor del unico item dispnible', () => {
  expect(calculateTotal([42])).toBe(42);
});


test('aplicar 20.5% de descuento en compras de 100', () => {
  expect(applyDiscount(100, 20.5)).toBe(79.5);
});

