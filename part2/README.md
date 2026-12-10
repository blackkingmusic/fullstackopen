# Parte 2 — Comunicación con el servidor

| App | Ejercicios |
| --- | --- |
| `courseinfo` | 2.1–2.5 |
| `phonebook` | 2.6–2.17 |
| `countries` | 2.18–2.20* |

## Ejecutar

Cada aplicación usa Vite + React:

```bash
cd courseinfo   # o phonebook / countries
npm install
npm run dev
```

### phonebook

Necesita el backend `json-server` en otra terminal:

```bash
cd phonebook
npx json-server -p 3001 db.json
```

### countries

El clima del ejercicio 2.20* necesita una clave gratuita de OpenWeatherMap.
Copiar `.env.example` a `.env` y completar `VITE_WEATHER_KEY`.
