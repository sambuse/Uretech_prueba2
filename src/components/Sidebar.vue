<template>
  <aside class="sidebar">
    <div class="logo">
      <img src="/assets/img/Logo.png" alt="Logo" />
    </div>
    <nav>
      <RouterLink class="link" to="/inicio">Inicio</RouterLink>
      <RouterLink class="link" to="/quienes-somos">Quiénes Somos</RouterLink>
      <RouterLink class="link" to="/productos">Productos</RouterLink>
      <RouterLink class="link" to="/contacto">Contacto</RouterLink>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 240px;
  background: #7d1515;
  color: white;
  height: 100vh;
  display: flex;
  flex-direction: column;
  padding: 20px;
  position: sticky;
  top: 0;
}

.logo {
  text-align: center;
  margin-bottom: 30px;
}

.logo img {
  width: 120px;
}

.link {
  display: block;
  color: white;
  text-decoration: none;
  margin-bottom: 15px;
  font-weight: 500;
}

.link.router-link-active {
  color:  #000000;
}
</style>
