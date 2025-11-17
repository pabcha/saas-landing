# 🛠️ Estándares de Codificación

Este proyecto utiliza herramientas profesionales para mantener altos estándares de calidad de código.

## 📋 Herramientas Configuradas

### **ESLint** - Linting de JavaScript
- Valida código JavaScript detectando errores y malas prácticas
- **Config**: `eslint.config.js`
- **Reglas**:
  - Indentación de 4 espacios
  - Comillas simples
  - Puntos y comas obligatorios
  - No usar `var`, preferir `const`
  - Igualdad estricta (`===`)

### **Prettier** - Formateador de Código
- Formatea automáticamente código para consistencia
- **Config**: `.prettierrc.json`
- **Opciones**:
  - Indentación: 4 espacios
  - Comillas: simples
  - Saltos de línea: CRLF (Windows)

### **Stylelint** - Validación de CSS
- Valida y formatea estilos CSS
- **Config**: `.stylelintrc.json`
- Basado en estándares SCSS

### **HTMLHint** - Validación de HTML
- Verifica accesibilidad y mejores prácticas de HTML
- **Config**: `.htmlhintrc`
- Valida:
  - Labels asociados a inputs
  - Atributos requeridos
  - IDs únicos
  - Accesibilidad general

## 📦 Scripts disponibles

```bash
# Ejecutar todos los linters
npm run lint

# Linting individual
npm run lint:js      # JavaScript
npm run lint:css     # CSS
npm run lint:html    # HTML

# Formatear código automáticamente
npm run format

# Verificar si el código está formateado
npm run check
```

## ✅ Resultados esperados

Después de ejecutar `npm run lint`, deberías ver:

```
> saas-landing-page@1.0.0 lint:js
> eslint js/**/*.js --fix

> saas-landing-page@1.0.0 lint:css
> stylelint css/**/*.css --fix

> saas-landing-page@1.0.0 lint:html
> htmlhint index.html
   
   Config loaded: E:\...\all-native\.htmlhintrc
   
   Scanned 1 files, no errors found.
```

## 🚀 Integración Continua

Para CI/CD, ejecuta antes de hacer commit:

```bash
npm run lint     # Valida todos los archivos
npm run format   # Formatea automáticamente
```

## 📝 Mejores Prácticas

1. **Antes de hacer commit**:
   ```bash
   npm run lint
   npm run format
   ```

2. **VS Code** - Instala extensiones:
   - ESLint
   - Prettier
   - Stylelint

3. **Configurar auto-format en save**:
   - `.vscode/settings.json`:
   ```json
   {
     "editor.formatOnSave": true,
     "editor.defaultFormatter": "esbenp.prettier-vscode"
   }
   ```

## 🔍 Archivos de configuración

| Archivo | Propósito |
|---------|-----------|
| `.eslintrc.json` | Configuración de ESLint |
| `.prettierrc.json` | Configuración de Prettier |
| `.stylelintrc.json` | Configuración de Stylelint |
| `.htmlhintrc` | Configuración de HTMLHint |
| `.gitignore` | Archivos ignorados por Git |

## 📚 Referencias

- [ESLint Docs](https://eslint.org/)
- [Prettier Docs](https://prettier.io/)
- [Stylelint Docs](https://stylelint.io/)
- [HTMLHint Docs](https://htmlhint.com/)

## ⚠️ Troubleshooting

### Warning: Module type not specified

Si ves esta advertencia en ESLint:
```
Module type of file:///... is not specified
```

Esto es un warning informativo. El linting funciona correctamente. Para eliminarlo, agrega a `package.json`:
```json
"type": "module"
```

Sin embargo, esto requeriría ajustar los imports. Por ahora, es seguro ignorar.

### Conflictos Prettier-ESLint

Si hay conflictos entre herramientas:
```bash
npm run format    # Prettier formatea
npm run lint:js   # ESLint valida
```

Ejecuta ambos en ese orden.
