import test from 'node:test'
import assert from 'node:assert/strict'
import { casos, revision } from '../src/data/registro.ts'

test('el registro tiene rutas únicas y está ordenado por aviso descendente', () => {
  assert.ok(casos.length > 0)
  assert.equal(new Set(casos.map(c => c.id)).size, casos.length)
  const fechas = casos.map(c => c.fecha)
  assert.deepEqual(fechas, fechas.toSorted().reverse())
})

for (const caso of casos) {
  test(caso.id + ' cumple los requisitos de publicación de Panamá 2026', () => {
    assert.equal(caso.pais, 'PA')
    assert.equal(caso.estado, 'verificado')
    assert.match(caso.fecha, /^2026-\d{2}-\d{2}$/)
    assert.equal(new Date(caso.fecha).toISOString().slice(0, 10), caso.fecha)
    assert.ok(caso.fecha <= revision)
    assert.match(caso.id, /^[a-z0-9-]+$/)
    assert.ok(caso.id.endsWith('-' + caso.fecha))
    assert.ok(caso.hechos.trim() && caso.datos.trim() && caso.alcance.trim())
    assert.ok(caso.fuentes.length > 0)
    for (const fuente of caso.fuentes) {
      assert.equal(new URL(fuente.url).protocol, 'https:')
      assert.ok(fuente.titulo.trim())
    }
  })
}
