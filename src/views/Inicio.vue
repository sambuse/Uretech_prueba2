<template>
  <section class="hero-banner">
    <div class="hero-content">
      <h1 class="hero-title">¿Qué es lo que hacemos?</h1>
      <p class="hero-text">
        URETECH, Somos una empresa dedicada a comercializar productos fabricados en poliuretano (PUR).
        <br />
        Nuestra especialidad está enfocada en el área industrial.
      </p>
    </div>
  </section>
</template>

<style scoped>
.hero-banner {
  /* Fondo */
  background-image: url('../assets/img/portada.jpg'); /* 📸 Ruta de tu imagen */
  background-size: cover;         /* Que cubra toda la sección */
  background-position: center;    /* Centrada */
  background-repeat: no-repeat;   /* No repetir */

  /* Tamaño de la sección */
  height: 100vh; /* Ocupa toda la altura de la pantalla */
  display: flex;
  align-items: center;
  justify-content: center;

  /* Efecto visual */
  color: white;
  text-align: center;
  position: relative;
}

/* Si quieres poner una capa semitransparente encima */
.hero-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.5); /* Negro translúcido */
  z-index: 0;
}

.hero-content {
  position: relative;
  z-index: 1;
  padding: 0 2rem; /* ← agrega espacio a los lados */
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 600;
  padding: 2rem 0; /* ← agrega espacio a los lados */
}

.hero-text {
  font-size: 1.2rem;
}
</style>
