# 🔑 Instrucciones para Agregar tu API Key de Flickr

## Paso 1: Obtener API Key

1. Ve a: https://www.flickr.com/services/api/misc.api_keys.html
2. Haz clic en **"Request an API Key"**
3. Selecciona **"Non-Commercial Key"** (es gratis)
4. Completa el formulario con:
   - App Name: "Galeria de Fotos"
   - App Description: "Aplicación de práctica para buscar fotos"
5. Acepta los términos y condiciones
6. **Copia tu API Key** (es una cadena larga de letras y números)

## Paso 2: Agregar API Key al Código

1. Abre el archivo `src/App.jsx`
2. Busca la línea 16 que dice:
   ```javascript
   const API_KEY = 'TU_API_KEY_AQUI'
   ```
3. Reemplaza `'TU_API_KEY_AQUI'` con tu API key real
4. Ejemplo:
   ```javascript
   const API_KEY = '1234567890abcdef1234567890abcdef'
   ```
5. Guarda el archivo

## Paso 3: Verificar que Funciona

1. La aplicación se recargará automáticamente
2. Deberías ver fotos de montañas cargándose
3. Prueba hacer clic en los botones de categorías
4. Prueba buscar términos personalizados como "sunset", "ocean", "cat", etc.

## ⚠️ Importante

- **NO compartas tu API key públicamente** (no la subas a GitHub sin protección)
- Si las fotos no cargan, revisa la consola del navegador (F12) para ver errores
- La API de Flickr es gratuita pero tiene límites de uso (suficiente para práctica)

## 🆘 Solución de Problemas

**Si no ves fotos:**

- Verifica que copiaste la API key correctamente (sin espacios extra)
- Asegúrate de que las comillas estén correctas
- Revisa la consola del navegador para errores

**Si ves un error de CORS:**

- Esto es normal en desarrollo local
- La API de Flickr debería funcionar sin problemas

**Si las imágenes cargan muy lento:**

- Es normal, depende de tu conexión a internet
- El spinner de carga se mostrará mientras se descargan
