<template>
  <section id="catalogo" class="py-5">
    <div class="container">
      <h1 class="text-center mb-lg-5">Nuestros Productos</h1>

      <!-- Botones de categorías -->
      <div class="d-flex flex-wrap gap-2 justify-content-center mb-5">
        <button
          v-for="(categoria, index) in categorias"
          :key="index"
          class="btn btn-outline-dark btn-cat"
          :class="{ active: categoriaActual === index }"
          @click="categoriaActual = index"
        >
          {{ categoria.nombre }}
        </button>
      </div>

      <!-- Contenido dinámico según categoría -->
      <div class="row g-4 align-items-center">
        <div class="col-lg-6">
          <div class="ratio ratio-16x9 rounded-3 overflow-hidden">
            <img
              :src="categorias[categoriaActual].imagen"
              class="w-100 h-100 object-cover"
              :alt="categorias[categoriaActual].titulo"
            />
          </div>
        </div>

        <div class="col-lg-6">
          <h3 class="fw-bold">{{ categorias[categoriaActual].titulo }}</h3>
          <hr />
          <div
            class="lead text-secondary"
            v-html="categorias[categoriaActual].descripcion"
          ></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "ProductosView",
  data() {
    return {
      categoriaActual: 0,
      categorias: [
        {
          nombre: "Ruedas",
          titulo: "Ruedas de poliuretano",
          imagen: "../assets/img/rueda.jpg",
          descripcion: `
            <p>El recubrimiento de poliuretano tiene extraordinaria resistencia a la abrasión, además de resiliencia y resistencia superior a aceites, solventes y ácidos en concentraciones moderadas.</p>
            <p>Las cubiertas sólidas se fabrican con polímero para aplicaciones críticas: resistencia a la abrasión, desgarre y tensión, así como a la compresión. El poliuretano tiene un 50% mayor capacidad de carga que la goma.</p>
            <p>Rueda de poliuretano 93 Shore-A color rojo. No deja huella, elástico, resistente a la abrasión, alta resistencia a rasgaduras y grietas. Protege los pisos y marcha silenciosa.</p>
          `,
        },
        {
          nombre: "Raspadores",
          titulo: "Raspadores de poliuretano",
          imagen: "./assets/img/raspador.jpg",
          descripcion: `
            <p>Dureza Shore-A para bandas de 18" a 48", adaptable a cualquier chasis. No requiere espacio para reparación.</p>
            <p>Diseño que desprende material sin afectar la cinta y mantiene filo continuo durante el desgaste.</p>
            <p>Aplicación clave en minería e industria para evitar acumulación de material bajo la estructura.</p>
          `,
        },
        {
          nombre: "Piezas",
          titulo: "Piezas de poliuretano",
          imagen: "./assets/img/piezas.jpg",
          descripcion: `
            <p>Fabricamos piezas especiales en diversas durezas y formas, según requerimientos del cliente.</p>
            <ul>
              <li>Lavadores de arena</li>
              <li>Mallas de arnero</li>
              <li>Guarderas</li>
              <li>Piezas especiales para minería</li>
            </ul>
          `,
        },
        {
          nombre: "Kit",
          titulo: "Kit reparador de cintas transportadoras",
          imagen: "./assets/img/kit.jpg",
          descripcion: `
            <p>Compuesto polimérico URETECH para reparar cubiertas de cintas de alta exigencia en terreno.</p>
            <ul>
              <li>Ideal para alimentadores en chancado primario</li>
              <li>Rápida y fácil aplicación</li>
              <li>En solo 1 hora vuelve a operar</li>
            </ul>
          `,
        },
        {
          nombre: "Cuñas",
          titulo: "Tope de rueda tipo cuña de poliuretano",
          imagen: "./assets/img/cuna.jpg",
          descripcion: `
            <p>Evita desplazamientos accidentales de vehículos. Resistente a grasas y aceites, se fija en cualquier terreno.</p>
            <p>Incluye asa central para fácil manipulación. Se recomiendan dos topes por vehículo.</p>
          `,
        },
      ],
    };
  },
};
</script>

<style scoped>
.btn-cat.active {
  background-color: #7d1515;
  color: #fff;
}

.object-cover {
  object-fit: contain;  /* antes: cover */
  background-color: #fff; /* opcional: rellena si sobran espacios */
}

h1 {
  font-weight: bold;
}

h3 {
  color: #000000;
}

ul {
  margin-top: 1rem;
  padding-left: 1.5rem;
}
</style>
