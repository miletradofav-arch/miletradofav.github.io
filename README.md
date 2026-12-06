# 🌐 Web de Manuel Delgado Abogados

Sitio web profesional para despacho de abogado especializado en Derecho Civil, Inmobiliario y Laboral.

---

## 📋 Archivos incluidos

```
web-miletradofav/
├── index.html          # Página principal
├── css/
│   └── style.css       # Estilos
├── js/
│   └── main.js         # JavaScript (menú, formulario, animaciones)
└── README.md           # Este archivo
```

---

## ⚠️ ANTES DE PUBLICAR: Datos a actualizar

Abre `index.html` y cambia estos datos:

### 1. Información de contacto
Busca y reemplaza:
- `info@miletradofav.com` → tu email real
- `+34 600 000 000` → tu teléfono real
- `[NÚMERO]` → tu número de colegiado
- `[CIUDAD]` → ciudad del colegio de abogados

### 2. Datos personales (opcional)
- Nombre completo en la sección "Sobre Mí"
- Años de experiencia (actualmente "10+")
- Número de casos (actualmente "+500")

### 3. Redes sociales (opcional)
Si tienes LinkedIn u otras redes, añádelas en el footer.

---

## 🚀 Cómo publicar en GitHub Pages (GRATIS)

### Paso 1: Crear cuenta en GitHub
1. Ve a https://github.com
2. Click en "Sign up"
3. Usa tu email y crea contraseña
4. Verifica tu cuenta (te enviarán un código)

### Paso 2: Crear repositorio
1. Click en el botón verde "+" → "New repository"
2. Nombre: `miletradofav.github.io` (exactamente así)
3. Deja "Public" seleccionado
4. Click en "Create repository"

### Paso 3: Subir archivos
1. En tu nuevo repositorio, click en "uploading an existing file"
2. Arrastra los archivos de esta carpeta:
   - `index.html`
   - La carpeta `css/` completa
   - La carpeta `js/` completa
3. Escribe un mensaje: "Primera versión de la web"
4. Click en "Commit changes"

### Paso 4: Ver tu web
En 2-5 minutos, tu web estará en:
```
https://miletradofav.github.io
```

---

## 🌐 Comprar dominio personalizado (.com o .es)

### Opciones populares:

| Proveedor | Precio aprox. | Web |
|-----------|---------------|-----|
| **Namecheap** | ~10€/año | namecheap.com |
| **OVH** | ~12€/año | ovh.es |
| **GoDaddy** | ~15€/año | godaddy.com |
| **Cloudflare** | ~10€/año | cloudflare.com |

### Pasos:
1. Busca disponibilidad de `miletradofav.com` o `.es`
2. Compra el dominio
3. Configura los DNS para apuntar a GitHub Pages (hay tutoriales en cada proveedor)

---

## ✏️ Cómo editar la web

### Opción A: Editar archivos directamente
1. Abre `index.html` en cualquier editor de texto
2. Modifica el texto que necesites
3. Guarda y vuelve a subir a GitHub

### Opción B: Pedirme cambios
Envíame un mensaje con qué quieres cambiar y lo modifico yo.

---

## 📱 Características de la web

- ✅ Diseño responsive (se ve bien en móvil, tablet y ordenador)
- ✅ Menú de navegación fijo
- ✅ Secciones: Inicio, Servicios, Sobre Mí, Contacto
- ✅ Formulario de contacto (necesita backend para enviar emails)
- ✅ Animaciones suaves al hacer scroll
- ✅ SEO básico incluido
- ✅ Colores profesionales (azul marino + dorado)

---

## 🔧 Próximos pasos recomendados

1. [ ] Actualizar datos de contacto reales
2. [ ] Crear cuenta de GitHub
3. [ ] Subir la web a GitHub Pages
4. [ ] Comprar dominio personalizado (opcional)
5. [ ] Configurar formulario de contacto (necesita backend)
6. [ ] Añadir fotos tuyas (opcional)
7. [ ] Crear página de política de privacidad (obligatorio por GDPR)

---

## ❓ ¿Necesitas ayuda?

Escríbeme y te guío paso a paso. 🚀

---

*Creado por tu asistente IA - Febrero 2026*

---

## Formulario, páginas legales y cookies (diciembre 2026)

- El formulario de contacto guarda cada consulta en la tabla `consultas_web` de Supabase (servidores en Irlanda). La clave de `js/main.js` es pública por diseño: la tabla solo deja **añadir** consultas, no leerlas.
- `aviso-legal.html`, `privacidad.html` y `cookies.html`: lo resaltado en amarillo son datos que el titular debe completar antes de publicar.
- El chat Tidio solo se carga si el visitante lo acepta en el aviso de cookies (`js/consentimiento.js`).
- Las fuentes se sirven desde la carpeta `fonts/` (licencia SIL OFL), sin conexión a Google.
