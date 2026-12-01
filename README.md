# Demos comerciales de USHU

- [Maison Aura](http://localhost:3000/demos/maison-aura) — Estudio ficticio de estética y belleza. La ruta raíz redirige a esta demo.
- [Oliva & Fuego](http://localhost:3000/demos/oliva-fuego) — Restaurante mediterráneo ficticio.
- [Carta digital de Oliva & Fuego](http://localhost:3000/demos/oliva-fuego/menu) — La misma carta en un formato para consultar desde el teléfono.


## Maison Aura

Demo comercial bilingüe para un estudio ficticio de estética y belleza. Inglés por defecto y español desde el encabezado. La ruta raíz redirige a `/demos/maison-aura`.

## Ejecutar en local

Requiere Node.js 20.9 o superior y npm.

```bash
npm ci
npm run dev
```

Abre [Maison Aura en localhost](http://localhost:3000/demos/maison-aura).

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

## Estructura

- `app/demos/maison-aura/` contiene la entrada, metadatos y estilos de Maison Aura. Los estilos están limitados al contenedor de la demo.
- `features/maison-aura/` agrupa el sitio, los componentes interactivos, los contenidos bilingües y la lógica de horarios y conversación.
- `public/maison-aura/` contiene los recursos locales. Para añadir otra demo, crea sus propios directorios equivalentes.

## Reservas y asistente

El formulario valida los datos en el navegador. Los turnos ilustrativos se calculan en la zona horaria del dispositivo, de martes a sábado. Se excluyen horas pasadas y horarios que excedan el cierre según la duración del tratamiento. La confirmación es simulada y los datos personales no se envían ni se guardan.

El asistente usa el catálogo, los horarios y el historial inmediato para responder en el idioma de la interfaz. El contrato `AssistantProvider` en `assistant-provider.ts` permite sustituir la implementación local por una llamada asíncrona a un endpoint propio. Una integración futura deberá guardar sus credenciales en el servidor. La demo funciona sin API, base de datos ni variables de entorno.

## Recursos visuales

Las fotografías del hero y los tratamientos proceden de [Unsplash](https://unsplash.com/license), cuya licencia permite el uso comercial.

| Archivo | Original |
| --- | --- |
| `hero.jpg` | [Facial](https://images.unsplash.com/photo-1570172619644-dfd03ed5d881) |
| `studio.jpg` | [Toallas y flores](https://images.unsplash.com/photo-1540555700478-4be289fbecef) |
| `body.jpg` | [Masaje](https://images.unsplash.com/photo-1600334129128-685c5582fd35) |

El interior, los retratos y las tres imágenes de galería se crearon para esta demo con la herramienta integrada ImageGen de OpenAI. El espacio y las profesionales retratadas son ficticios. Los archivos optimizados se sirven desde `public/maison-aura/`. El uso de las imágenes generadas se rige por los [Términos de uso de OpenAI](https://openai.com/en-GB/policies/row-terms-of-use/).

### Dirección de las imágenes generadas

Las seis imágenes comparten esta instrucción, seguida de la indicación individual de cada archivo.

> Photorealistic natural editorial photograph for Maison Aura, a fictional premium boutique skin and body studio. Warm ivory, oat linen, pale limestone, medium walnut and touches of muted terracotta. Soft natural daylight with believable shadows, tactile fine detail, softly muted film color and candid editorial realism. No words, logos, signage or watermarks. Create one image.

- `studio-interior.jpg` · Landscape 4:3 wide architectural photograph. A single treatment bed dressed in ivory linen in a warm limewash room, with curved plaster alcove, walnut cabinetry, warm wall sconce and gently diffused window light. Intimate believable treatment room with subdued shadows and room beyond the bed.
- `sophie-laurent.jpg` · Landscape 4:3 waist-up editorial staff portrait of a fictional French facial specialist, early 40s, short dark brown wavy hair. Ecru wrap-front spa tunic with sleeves, warm neutral beige limewash backdrop, soft window daylight from camera left, calm friendly direct gaze, centered face with generous room above and to the sides. 50mm natural portrait perspective.
- `maya-chen.jpg` · Landscape 4:3 waist-up editorial staff portrait of a fictional East Asian body therapist in her mid 30s, dark hair in a low bun. Ecru wrap-front spa tunic with sleeves, warm neutral beige limewash backdrop, soft window daylight from camera left, calm friendly direct gaze, centered face with generous room above and to the sides. 50mm natural portrait perspective.
- `gallery-lounge.jpg` · Square editorial architectural photograph of a boutique spa waiting nook, a low lounge chair in oatmeal linen, small walnut table with ceramic tea cup, textured plaster wall, soft late-afternoon sun and subtle olive branch shadow. Natural atmosphere, no treatment bed.
- `gallery-linen.jpg` · Portrait 4:5 tightly framed still life of folded ivory linen and a hand-thrown shallow terracotta bowl on a travertine ledge, tactile woven fibers and soft dappled window light. Restrained, natural, visually interesting composition.
- `gallery-oil.jpg` · Portrait 4:5 editorial beauty detail. Accurate natural hands of a spa professional in cream uniform, pouring a few drops of golden body oil from a small amber glass bottle into a handmade shallow cream ceramic dish on a walnut counter. Close crop, soft window highlights.

DM Sans y Fraunces se sirven localmente desde Fontsource bajo SIL Open Font License.

Al preparar un despliegue, define `MAISON_AURA_SITE_URL` con el origen público para activar la imagen Open Graph.


## Oliva & Fuego

- `app/demos/oliva-fuego/` contiene las dos rutas, metadatos y estilos limitados a la demo.
- `features/oliva-fuego/data.ts` concentra los 24 platos y bebidas bilingües, horarios, alérgenos ficticios y reglas de turnos. Las dos rutas comparten el componente de carta y permiten combinar categoría con preferencias alimentarias.
- `features/oliva-fuego/booking.tsx` valida fecha y hora en la zona horaria del dispositivo, admite de 1 a 8 comensales y muestra un resumen editable antes de confirmar. Los datos quedan en el estado de la página. No se guardan ni se envían.
- `features/oliva-fuego/assistant.ts` implementa el contrato asíncrono `AssistantProvider`. Responde con los datos de la carta y retiene el plato consultado para preguntas de seguimiento. Una integración futura puede sustituir ese proveedor por un endpoint propio con credenciales en el servidor.
- El QR se genera en el navegador con [node-qrcode](https://github.com/soldair/node-qrcode), usando el origen de la página y el idioma elegido. Al desplegar, se adapta al dominio de la demo sin configuración adicional. Desde otro dispositivo, debe escanearse en un origen accesible para ese dispositivo.

### Imágenes y procedencia

Los archivos optimizados se guardan en `public/oliva-fuego/`. Las imágenes se crearon para esta demo con ImageGen integrado y representan escenas, platos y personas ficticios. Su uso se rige por los [Términos de uso de OpenAI](https://openai.com/en-GB/policies/row-terms-of-use/). La galería usa cinco archivos reservados para esa sección.

La dirección compartida de generación fue:

> Photorealistic editorial photography for a fictional contemporary Mediterranean restaurant. Charcoal, dark olive, warm cream, aged brass. Fine film grain, real food textures, sophisticated restrained styling. No text, signage or logos.

Indicaciones individuales:

- `hero.jpg` · Landscape 16:9. Dark charcoal fire-cooked whole sea bream with blistered citrus and herbs, olive oil shimmer on dark ceramic, dramatic warm light, subject to the right, very dark negative space at left for typography.
- `story.jpg` · Landscape photograph of a chef's hands at a Mediterranean restaurant hearth, glowing embers and cast iron, apron and wooden counter, dark earthy atmosphere.
- `chef.jpg` · Portrait of a fictional 42-year-old Mediterranean chef Mateo Serrano, cropped at waist, charcoal apron over cream work shirt, natural window light in a dim warm kitchen, approachable, authentic, face centered.
- `signature.jpg` · Landscape close-up of charred octopus with golden potatoes and herb oil on hand-thrown cream ceramic, dramatic side light, elegant appetizing texture.
- `interior.jpg` · Landscape restaurant interior, olive-dark wood banquettes, textured plaster, vintage warm brass lighting, an intimate Mediterranean dining room at dusk.
- `plate.jpg` · Portrait close up of hand-cut ribbons of pasta with wild mushrooms and browned butter on a deep cream plate, warm natural tabletop light.
- `table.jpg` · Portrait editorial restaurant table with linen napkins, cream ceramics, wine glass, candle and dark olive banquette, intimate warm atmosphere.
- `ingredients.jpg` · Portrait overhead of fresh figs, lemons, olives and sprigs of herbs on a weathered dark walnut board, soft side light.
- `detail.jpg` · Portrait close-up of hands finishing a dish with olive oil at a restaurant pass, warm light, authentic candid food photography.
- `pasta.jpg` · Square close-up overhead of pappardelle ribbons with sautéed wild mushrooms and green thyme on a dark olive ceramic plate, fork at the edge, warm angled light and charcoal tabletop. Distinct overhead framing and dark plate.

