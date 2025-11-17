# DataFlow - Landing Page SaaS

Una landing page moderna y profesional para un SaaS imaginario de automatización empresarial. Construida con HTML, CSS y JavaScript vanilla, con diseño responsive y características interactivas.

## 🚀 Características

- **Diseño Responsive**: Completamente adaptable a dispositivos móviles, tablets y desktops
- **Modern CSS**: Utiliza variables CSS, Grid y Flexbox para un diseño flexible
- **Interactividad**: Navegación fluida, menú móvil, formularios con validación
- **Animaciones Suaves**: Transiciones CSS y animaciones de scroll
- **Secciones Completas**:
  - Hero atractivo con CTA
  - Características principales
  - Cómo funciona
  - Planes de precios
  - Testimonios de clientes
  - Formulario de contacto
  - Footer informativo

## 📁 Estructura del Proyecto

```
all-native/
├── index.html           # Página principal
├── package.json         # Configuración npm
├── README.md           # Este archivo
├── css/
│   └── styles.css      # Estilos principales
├── js/
│   └── main.js         # Lógica de interactividad
└── assets/             # Carpeta para futuros assets
```

## 🛠️ Instalación

1. **Clonar o descargar el proyecto**

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **O ejecutar con auto-reload en el navegador**
   ```bash
   npm start
   ```

El navegador se abrirá automáticamente en `http://localhost:8080`

## ✅ Estándares de Codificación

Este proyecto implementa estándares profesionales con herramientas de linting y formateo:

### Herramientas Configuradas
- **ESLint**: Validación de JavaScript
- **Prettier**: Formateo automático de código
- **Stylelint**: Validación de CSS
- **HTMLHint**: Validación de HTML y accesibilidad

### Comandos de Calidad

```bash
# Validar todo el código
npm run lint

# Validar por tipo
npm run lint:js      # JavaScript
npm run lint:css     # CSS
npm run lint:html    # HTML

# Formatear automáticamente
npm run format

# Verificar formato
npm run check
```

**Ver `CODING_STANDARDS.md` para más detalles**.

## 📦 Dependencias

- **http-server** (dev): Servidor web local para desarrollo
- **eslint**: Linter para JavaScript
- **prettier**: Formateador de código
- **stylelint**: Linter para CSS
- **htmlhint**: Validador de HTML

## 📦 Dependencias

- **http-server** (dev): Servidor web local para desarrollo
- **eslint**: Linter para JavaScript
- **prettier**: Formateador de código
- **stylelint**: Linter para CSS
- **htmlhint**: Validador de HTML

## 🎨 Diseño y Estilo

- **Colores principales**: Azul (#0066ff) con gradientes
- **Tipografía**: System fonts para mejor compatibilidad y rendimiento
- **Sombras y espaciado**: Coherentes en toda la página
- **Breakpoints**:
  - Desktop: 1200px
  - Tablet: 768px
  - Mobile: 480px

## 🔧 Características Técnicas

### JavaScript
- Menú móvil interactivo con toggle
- Navegación smooth scroll
- Validación de formulario de contacto
- Sistema de notificaciones flotantes
- Intersection Observer para animaciones de scroll
- Manejo de eventos en botones CTA

### CSS
- Variables CSS para fácil personalización
- Grid layout responsivo
- Flexbox para alineaciones
- Media queries para adaptabilidad
- Animaciones y transiciones suaves

## 📝 Personalización

### Cambiar Colores
Edita las variables CSS en `css/styles.css`:

```css
:root {
    --primary-color: #0066ff;
    --primary-dark: #0052cc;
    /* ... */
}
```

### Modificar Contenido
- **Textos**: Edita directamente en `index.html`
- **Planes de precios**: Actualiza la sección pricing
- **Testimonios**: Agrega nuevos en la sección testimonials

### Agregar Nuevas Secciones
1. Añade el HTML en `index.html`
2. Crea estilos en `css/styles.css`
3. Agrega lógica si es necesaria en `js/main.js`

## 🚀 Deployment

### GitHub Pages
```bash
# El contenido estático se puede servir directamente
```

### Vercel / Netlify
```bash
# Conectar el repositorio y seleccionar publicar
```

### Servidor Personal
```bash
# Copiar todos los archivos al servidor web
```

## 🔐 SEO y Accesibilidad

- Estructura semántica HTML
- Meta tags apropiados
- Títulos y descripciones
- Alt text para imágenes (cuando se agreguen)
- Accesibilidad de teclado
- Contraste de colores apropiado

## 📊 Rendimiento

- **Carga rápida**: Sin dependencias pesadas
- **Optimizado**: CSS minificado en producción
- **Mobile-first**: Diseño pensado para móvil
- **Lighthouse ready**: Cumple con estándares de calidad

## 🤝 Contribuciones

Para mejoras o cambios:
1. Crea una rama
2. Realiza los cambios
3. Prueba en diferentes navegadores
4. Envía un pull request

## 📄 Licencia

MIT - Libre para usar y modificar

## 📞 Soporte

Para preguntas o reportar bugs:
- Email: hello@dataflow.com
- Horario: Lun-Vie 9:00 - 18:00 CET

---

**Última actualización**: Noviembre 2024

Desarrollado para demostrar mejores prácticas en desarrollo web frontend con tecnologías estándar.
