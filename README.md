# Estudiando Juntos

Prototipo front-end de plataforma de asesorías académicas entre estudiantes de la UDEM.
Desarrollado para la materia *Fundamentos de la Salud y Bienestar*.

## Stack

- Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## Rutas

| Ruta | Descripción |
|------|-------------|
| `/` | Landing page |
| `/tutores` | Buscador y grid de tutores |
| `/tutores/[id]` | Perfil de tutor |
| `/materiales` | Repositorio de materiales |
| `/sesion` | Sala de asesoría simulada |
| `/registro` | Registro de alumno o tutor |

## Estructura

```
app/          → Rutas (App Router)
components/   → UI, layout, y componentes por sección
lib/          → mockData, types, motion variants
```

## Notas

- Sin backend. Todo es simulado con datos estáticos.
- Formularios validan en cliente pero no envían datos.
- Avatares generados con DiceBear.
