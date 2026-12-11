const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('compara final de placa com dia e trata cidades sem cobertura', () => {
  const script = fs.readFileSync('dist/index.html', 'utf8').match(/<script>([\s\S]*?)<\/script>/)[1];
  const listeners = {}, heading = {}, detail = {}, plate = { value: '1' }, city = { value: 'sp' }, answer = { classList: { remove() {} } };
  const form = { addEventListener: (name, fn) => { listeners[name] = fn; } };
  const document = { querySelector: id => ({ '#form': form, '#plate': plate, '#city': city, '#heading': heading, '#detail': detail, '#answer': answer })[id] };
  const Date = class { getDay() { return 1; } };
  vm.runInNewContext(script, { document, Date });
  listeners.submit({ preventDefault() {} }); assert.match(heading.textContent, /Atenção/);
  plate.value = '3'; listeners.submit({ preventDefault() {} }); assert.match(heading.textContent, /Sem restrição nesta simulação/);
  city.value = 'none'; listeners.submit({ preventDefault() {} }); assert.match(heading.textContent, /Não há regra cadastrada/);
});
