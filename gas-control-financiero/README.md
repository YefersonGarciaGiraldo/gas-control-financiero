  ==================================================
  ## SISTEMA DE CONTROL FINANCIERO NEGOCIO DE PIERCINGS / BY Yeferson Garcia
  ==================================================
    Este sistema esta creado con la finalidad de automatizar y simplificar el proceso de insercción de datos, permitiendo al usuario
    ingresar de manera comoda y sencilla los productos o servicios vendidos en su negocio, ademas de esto le permite ver en tiempo real
    las ventas ingresadas, el cliente, entre otros parametros de las ventas.Controlando el acceso y nivel de permisos mediante la cuenta google con la que ingrese el usuario y segun su rol asignado.

  ==================================================
  ## INSTALACION: DATOS SENSIBLES
  ==================================================
  - >NOTA<
    Este repositorio es una copia fiel del sistema original desarrollado por Yeferson Garcia, el cual habita en los servidores de google,
    es por ello que se ocultaron algunos datos sensibles y fueron remplazados por el nombre del dato que debes ingresar si deseas probar este sistema, como:

    Código.gs:

    const SPREADSHEET_ID = 'AQUI_EL_ID_DE_TU_HOJA';
    const SHEET_NAME = 'AQUI_EL_NOMBRE_DE_TU_HOJA';

    const USUARIOS_AUTORIZADOS = {
      'AQUI_USUARIO_ADMIN@CORREO.COM': 'ADMIN',
      'AQUI_USUARIO_AUTORIZADO1@CORREO.COM': 'USER',
    };

    Index.html:

    <iframe 
      width="100%" 
      height="700" 
      src="AQUI_EL_LINK_DE_TU_GRAFICO" 
      frameborder="0" 
      style="border:0; display: block;" 
      allowfullscreen>
    </iframe>
  ==================================================
  ## INSTALACION: PRE REQUISITOS
  ==================================================
    Se requiere una cuenta de Google y acceso básico a Google Drive/Sheets para desplegar el proyecto
  
  ==================================================
  ## INSTALACION PASO 3
  ==================================================
    Ahora que ya tienes tu hoja y opcionalmente los usuarios y grafico, puedes copiar este repositorio en tu dispositivo local o en la consola de apps script de google, cambia las variables de datos sensibles mencionadas anteriormente [INSTALACION: DATOS SENSIBLES].
  
  ==================================================
  ## TECNOLOGIAS USADAS
  ==================================================
    ENTORNO DE DESARROLLO: APPS SCRIPT
    HOJA COMO BASE DE DATOS: GOOGLE SHEETS
    GRAFICOS DE BARRAS: LOOKER STUDIO
    LENGUAJES: JAVASCRIPT, HTML, CSS

  ==================================================
  ## LICENCIA
  ==================================================
    Este proyecto es de carácter privado y personal. Todos los derechos están reservados. El código fuente no puede ser distribuido, modificado ni utilizado con fines comerciales sin autorización expresa del autor.

  ==================================================
  ## AUTOR
  ==================================================

    Proyecto desarrollado y mantenido por:

    Yeferson Alexander García Giraldo

    GitHub: https://github.com/YefersonGarciaGiraldo
