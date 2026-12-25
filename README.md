# Rutina con mancuernas

Una web para entrenar fuerza en casa. Lleva la sesión serie por serie al tempo de cada ejercicio, dice qué discos poner, decide cuándo subir de peso y guarda el avance. Se instala en el teléfono y funciona sin internet.

Trae una rutina de ejemplo de dos días para que la cambiés por la tuya. Es HTML, CSS y JavaScript, sin dependencias ni paso de compilación.

## Verla

Descargá la carpeta (en GitHub, **Code → Download ZIP**), descomprimila y abrí `index.html` con doble clic en una computadora. No hace falta instalar nada. [COMO-USAR.md](COMO-USAR.md) explica cada pantalla.

Para cambiar la rutina o publicarla necesitás [Node](https://nodejs.org) 22 o más reciente.

## 1. Poner tu equipo

En `data/rutina.json`, dentro de `programa.equipo`:

```json
"equipo": {
  "discosLb": [{ "lb": 10, "cantidad": 4 }, { "lb": 5, "cantidad": 4 }, { "lb": 2.5, "cantidad": 4 }],
  "barraKg": 2,
  "maximoPorManoKg": null
}
```

- `discosLb`: cuántos discos tenés de cada peso, en total.
- `barraKg`: cuánto pesa una barra vacía, con sus roscas. Pesala, porque cambia de una marca a otra.
- `maximoPorManoKg`: el peso más alto por mano que querés que la web te sugiera, o `null` para no poner límite.

Si tus mancuernas son de peso fijo, o tus discos están en kilos, poné en cambio la lista de pesos que podés usar:

```json
"equipo": { "mancuernasKg": [2, 4, 6, 8, 10], "maximoPorManoKg": null }
```

Después de cualquier cambio, corré esto dentro de la carpeta:

```
node herramientas/actualizar-datos.mjs
```

Calcula todos los pesos que podés armar y los agrega solo en `rutina.json` (`escalones…`, `techo…` y `unaMancuerna`; esos no se editan). Si la rutina tiene un error, te dice dónde.

## 2. Poner tu rutina

En el mismo archivo:

- `programa.ordenSemanal`: el orden en que se turnan los días, por ejemplo `["A", "B"]` o `["A", "B", "C"]`.
- `programa.diasPorSemana`: cuántas veces entrenás por semana.
- `programa.duracionMin`, `descansoSeg` y `arranque`: la duración, el descanso y las primeras semanas con menos series.
- `dias`: cada día, con una letra en `id`, y sus ejercicios. En `superseries` van los que se alternan, de a dos; en `cierre`, los que se hacen solos al final.

Cada ejercicio lleva:

| Campo | Qué es |
|---|---|
| `exerciseId` | El ejercicio, con el nombre de la tabla de abajo |
| `series` | Cuántas series |
| `repMin`, `repMax` | El rango de repeticiones |
| `tiempoSeg` | En vez de repeticiones, segundos: `"20-45"` |
| `cargaKgMin` | El peso para empezar, por mano. `0` si es sin peso |
| `tempo` | Segundos al bajar, en la pausa y al subir: `"3-0-1"` |
| `rpe` | El esfuerzo, de 1 a 10. `"7-8"` es terminar con 2 o 3 repeticiones de sobra |
| `porLado` | `true` si se hace primero un lado y después el otro |

Guardá el archivo y volvé a correr `node herramientas/actualizar-datos.mjs`.

### Ejercicios que ya vienen con figura

| Ejercicio | `exerciseId` | Equipo |
|---|---|---|
| Sentadilla goblet | `sentadilla-goblet` | 1 mancuerna |
| Remo a una mano con apoyo | `remo-una-mano` | 1 mancuerna |
| Press de piso con mancuernas | `press-piso` | 2 mancuernas |
| Flexiones con manos elevadas | `flexiones-manos-elevadas` | Peso corporal |
| Peso muerto rumano | `peso-muerto-rumano` | 2 mancuernas |
| Elevación lateral | `elevacion-lateral` | 2 mancuernas |
| Curl de bíceps | `curl-biceps` | 2 mancuernas |
| Sentadilla búlgara | `sentadilla-bulgara` | 2 mancuernas |
| Press militar de pie | `press-militar-pie` | 2 mancuernas |
| Peso muerto rumano a una pierna | `peso-muerto-rumano-una-pierna` | 2 mancuernas |
| Remo inclinado con 2 mancuernas | `remo-inclinado-2-mancuernas` | 2 mancuernas |
| Extensión de tríceps sobre la cabeza | `extension-triceps-sobre-cabeza` | 1 mancuerna |
| Elevación de talones de pie | `elevacion-talones-pie` | 2 mancuernas |
| Zancada inversa (reverse lunge) | `zancada-inversa` | 2 mancuernas |
| Press de piso agarre neutro | `press-piso-neutro` | 2 mancuernas |
| Puente de glúteo con mancuerna | `puente-gluteo` | 1 mancuerna |
| Curl martillo | `curl-martillo` | 2 mancuernas |
| Aperturas invertidas (pájaros) | `aperturas-invertidas` | 2 mancuernas |
| Caminata del granjero (farmer carry) | `farmer-carry` | 2 mancuernas |
| Plancha frontal | `plancha-frontal` | Peso corporal |
| Caminata maleta (suitcase carry) | `suitcase-carry` | 1 mancuerna |
| Dead bug (bicho muerto) | `dead-bug` | Peso corporal |
| Elevación de talones a una pierna | `elevacion-talones-una-pierna` | 1 mancuerna |
| Plancha lateral | `plancha-lateral` | Peso corporal |

Podés agregar otros en `data/ejercicios.json` copiando la forma de uno que ya esté. Sin figura funcionan igual, solo con el texto.

## 3. Poner tus reglas

`perfil-y-reglas.md` trae indicaciones generales de seguridad y `progresion-y-cambios.md`, cuándo subir de peso o cambiar algo. Podés editarlos. La web no reemplaza a un profesional de salud.

## 4. Publicarla en tu cuenta (opcional)

Sirve para usarla en el teléfono. Los pasos están en [cloudflare/LEEME.md](cloudflare/LEEME.md) y caben en el plan gratuito de Cloudflare.

La web publicada la puede abrir cualquiera que tenga la dirección, así que no escribás en ella datos de salud. Tampoco subás a GitHub los archivos que da «Exportar».

## Licencias de terceros

Las letras y el mapa del cuerpo son de otros autores. Sus licencias están en [LICENCIAS-DE-TERCEROS.md](LICENCIAS-DE-TERCEROS.md).
