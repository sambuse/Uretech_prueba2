<template>
  <section id="contacto" class="py-5">
    <div class="container">
      <div class="row g-4 align-items-stretch">
        <!-- Columna 1: Formulario -->
        <div class="col-12 col-lg-6">
          <div class="card h-100 border-0 shadow-sm rounded-4">
            <div class="card-body">
              <h2 class="fw-bold mb-3">Contacto</h2>
              <p class="text-secondary small mb-3">
                Ruedas y recubrimientos en poliuretano, reparación de cintas, raspadores y más.
              </p>

              <!-- Formulario -->
              <form class="row g-3" @submit.prevent="enviarFormulario">
                <div class="col-12">
                  <label class="form-label">Nombre</label>
                  <input v-model="form.nombre" class="form-control" required />
                </div>
                <div class="col-12">
                  <label class="form-label">Empresa</label>
                  <input v-model="form.empresa" class="form-control" required />
                </div>
                <div class="col-12">
                  <label class="form-label">Teléfono</label>
                  <input v-model="form.telefono" type="tel" class="form-control" required />
                </div>
                <div class="col-12">
                  <label class="form-label">Correo</label>
                  <input v-model="form.correo" type="email" class="form-control" required />
                </div>
                <div class="col-12">
                  <label class="form-label">Servicio</label>
                  <select v-model="form.servicio" class="form-select">
                    <option>Ruedas de poliuretano</option>
                    <option>Raspadores de banda</option>
                    <option>Reparación de cintas</option>
                    <option>Pieza a medida</option>
                    <option>Otros</option>
                  </select>
                </div>
                <div class="col-12">
                  <label class="form-label">Mensaje</label>
                  <textarea v-model="form.mensaje" class="form-control" rows="5"></textarea>
                </div>
                <div class="col-12 d-grid">
                  <button type="submit" class="btn btn-danger mt-2">Enviar</button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <!-- Columna 2: Mapa -->
        <div class="col-12 col-lg-6">
          <div class="card h-100 border-0 shadow-sm rounded-4">
            <div class="card-body">
              <h2 class="fw-bold mb-3">Ubicación</h2>

              <div class="ratio ratio-16x9 rounded-4 overflow-hidden border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3332.3462267473146!2d-70.67955182573397!3d-33.36202594298672!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c70246c004fb%3A0x66bf892dd99f9a77!2sC.%20Nueva%201661%2C%20Huechuraba%2C%20Regi%C3%B3n%20Metropolitana!5e0!3m2!1ses-419!2scl!4v1757519829344!5m2!1ses-419!2scl"
                  style="border:0;"
                  allowfullscreen
                  loading="lazy"
                  title="Mapa de ubicación URETECH">
                </iframe>
              </div>

              <p class="mt-3 mb-0 text-secondary">
                Calle Nueva 1661, 8600094 Huechuraba, Región Metropolitana
              </p>
              <br />
              <div class="d-flex align-items-center">
                <i class="bi bi-telephone me-2"></i>
                <p class="mb-0">22488363</p>
              </div>
              <div class="d-flex align-items-center">
                <i class="bi bi-envelope me-2"></i>
                <a href="mailto:ventas@uretech.cl" class="text-decoration-none">ventas@uretech.cl</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from "vue";

const form = reactive({
  nombre: "",
  empresa: "",
  telefono: "",
  correo: "",
  servicio: "Ruedas de poliuretano",
  mensaje: "",
});

const enviarFormulario = () => {
  console.log("Formulario enviado:", form);
  alert("Gracias por contactarnos. Te responderemos pronto.");
};
</script>

<style scoped>
#contacto {
  background-color: #f9f9f9;
}
</style>
