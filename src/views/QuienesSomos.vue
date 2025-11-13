<template>
  <section id="info" class="hero-features">
    <div class="container">
      <h1 class="text-center">Quiénes Somos</h1>
      <p class="lead">
        URETECH es una empresa dedicada a la fabricación, diseño y comercialización de productos construidos en poliuretano. 
        Suministramos a nuestros clientes una amplia gama de productos con un elevado estándar de calidad y de costes reducidos.
        <br /><br />
        Estamos especializados en la atención del área industrial, orientando al cliente a que adquiera una solución efectiva e inmediata, 
        para que no se vea afectada su productividad.
        <br /><br />
        Nuestra empresa nace a fines del año 2000 y desde ese momento nos caracterizamos por tener un fuerte crecimiento en el área, 
        gracias al constante apoyo de nuestros clientes y proveedores.
      </p>

      <div class="mt-5">
        <h4>El poliuretano (PUR)</h4>
        <p class="lead">
          Es muy conocido por sus grandes propiedades mecánicas, su excelente resistencia a la abrasión, su resistencia a la compresión 
          y al corte nos da muchas ventajas comparado con otros elastómeros.
          <br /><br />
          Fabricamos piezas de poliuretano con amplia gama de dureza de varias formas y tamaños. Utilizamos los mejores polímeros del mundo.
          <br /><br />
          La mejor propiedad para buscar el uso de la aplicación del material poliuretano es su durabilidad y resistencia al desgaste en uso crítico, 
          mayor que las gomas. La única propiedad que no puede ser sustituida es la de la temperatura sobre los 85°C, 
          la cual hasta actualmente no ha sido desarrollada.
          <br /><br />
          Las piezas elaboradas de poliuretanos, por su alta resistencia al desgaste, capacidad de carga, resistencia a la abrasión 
          y su gran variedad de dureza, son cada vez más utilizadas en maquinaria industrial.
        </p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "QuienesSomosView",
};
</script>

<style scoped>
.hero-features {
  background-color: #ffffff;
  color: #000000;
  padding: 80px 20px;
  min-height: 100vh;
}

.container {
  max-width: 900px;
  margin: 0 auto;
}

h1 {
  font-size: 2.3rem;
  margin-bottom: 2rem;
  font-weight: bold;
}

h4 {
  margin-top: 2rem;
  color: #000000;
}

p {
  font-size: 1.1rem;
  line-height: 1.7;
  font-weight: medium;
}
</style>
