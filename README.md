# Aedos-app-e2e

Para ejecutar los tests hay que seguir los siguientes pasos:

1. Clonar el repositorio al equipo.
2. Instalar Node LTS (https://nodejs.org/en/download).
3. Instalar Yarn (https://yarnpkg.com/getting-started/install).
   1. `https://yarnpkg.com/getting-started/install`
4. Crear en la raíz del proyecto un archivo .env con las siguientes configuraciones:
   1. ```
      BASE_URL="URL de la aplicación hasta justo antes del último /"
      username_cantante="USUARIO"
      password_cantante="CONTRASEÑA"
5. Instalar las dependencias con `yarn install`.
6. Ejecutar el test con `yarn run wdio`.

Los informes de la ejecución se guardan en la carpeta `./reports` con formato HTML.