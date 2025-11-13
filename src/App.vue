<template>
  <div id="app" class="d-flex flex-column min-vh-100">

    <!-- Contenedor principal -->
    <div class="d-flex flex-grow-1">
      <!-- Menú lateral -->
      <Sidebar />

      <!-- Contenido principal -->
      <main class="flex-grow-1 p-4">
        <RouterView />
      </main>
    </div>

    <!-- Botón flotante de WhatsApp -->
    <a
      href="https://wa.me/56931049234?text=Hola%20URETECH%2C%20necesito%20ayuda"
      class="whatsapp-float"
      target="_blank"
      rel="noopener"
      aria-label="WhatsApp URETECH"
      title="WhatsApp URETECH"
    >
      <i class="bi bi-whatsapp"></i>
    </a>

    <!-- Pie de página -->
    <footer class="footer bg-dark text-light py-3 mt-auto">
      <div
        class="container-fluid d-flex flex-column flex-md-row justify-content-between align-items-center px-4"
      >
        <div class="mb-2 mb-md-0">
          © 2025 <strong>URETECH</strong> — Todos los derechos reservados
        </div>

        <div class="mb-2 mb-md-0 text-muted small fst-italic">
          <i class="bi bi-clock me-1"></i>
          Lun–Vie 09:00–18:00 / Sáb 09:00–14:00
        </div>

        <div
          class="d-flex align-items-center gap-3 flex-wrap justify-content-center"
        >
          <a
            href="https://www.facebook.com/"
            target="_blank"
            class="text-light fs-5"
            aria-label="Facebook URETECH"
          >
            <i class="bi bi-facebook"></i>
          </a>

          <a
            href="tel:+56224888363"
            class="text-light text-decoration-none d-flex align-items-center gap-1"
          >
            <i class="bi bi-telephone"></i>
            <span>+56 22488363</span>
          </a>

          <a
            href="mailto:ventas@uretech.cl"
            class="text-light text-decoration-none d-flex align-items-center gap-1"
          >
            <i class="bi bi-envelope"></i>
            <span>ventas@uretech.cl</span>
          </a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import Sidebar from "./components/Sidebar.vue";
</script>

<style>
main {
  background: #f9fafb;
}

/* Footer */
.footer a:hover {
  color: #dc3545;
}

.bi-facebook {
  background-color: #fff;
  color: #000;
  border-radius: 50%;
  padding: 3px;
}

/* Botón flotante WhatsApp */
.whatsapp-float {
  position: fixed;
  right: 18px;
  bottom: max(18px, env(safe-area-inset-bottom, 18px));
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #25d366;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.25);
  z-index: 1040;
  transition: transform 0.2s, box-shadow 0.2s, opacity 0.2s;
  text-decoration: none;
}

.whatsapp-float:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.3);
  color: #fff;
}
</style>
