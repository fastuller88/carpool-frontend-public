<template>
  <div class="card-busqueda mx-2 mb-3" v-if="$vuetify.breakpoint.smAndUp">
    <v-toolbar flat color="greygit gris--text " height="44" class="pl-0">
      <v-toolbar-title class="pl-0 ml-0">
        <span class="body-1 font-weight-bold">
          Configuraciones
        </span>
      </v-toolbar-title>
    </v-toolbar>
    <v-divider></v-divider>
    <v-list dense>
      <template v-for="(item, index) in items">
        <v-list-tile ripple @click="toggle(index)">
          <v-list-tile-content>
            <v-list-tile-title
              :class="index == active ? classActive : classList"
              >{{ item.title }}</v-list-tile-title
            >
          </v-list-tile-content>
        </v-list-tile>
        <!--             <v-divider
              v-if="index + 1 < items.length"
              :key="index"
            ></v-divider> -->
      </template>
    </v-list>
  </div>
</template>
<script>
require("../../../../static/css/style.css");
export default {
  props: ["active"],
  data() {
    return {
      selected: [2],
      classActive: "negro--text body-1 font-weight-regular",
      classList: "bluelight--text body-1 font-weight-regular",
      items: [
        { title: "Perfil", icon: "question_answer", url: "profile" },
        { title: "Preferencias", icon: "question_answer", url: "preferences" },
        {
          title: "Certificaciones",
          icon: "question_answer",
          url: "certifications",
        },
        {
          title: "Opiniones recibidas",
          icon: "question_answer",
          url: "in-comments",
        },
        {
          title: "Opiniones dejadas",
          icon: "question_answer",
          url: "out-comments",
        },
        {
          title: "Configuración",
          icon: "question_answer",
          url: "account",
        },
        // { title: 'Método de pago', icon: 'question_answer', url: 'payout' },
        // { title: 'Términos del Servicio', icon: 'question_answer',  url: 'content'  },
        // { title: 'Contabilidad', icon: 'question_answer',  url: 'accounting'  },
        // { title: 'Apariencia', icon: 'question_answer' },
        // { title: 'Servicios externos', icon: 'question_answer' },
      ],
      right: null,
    };
  },
  methods: {
    toggle(index) {
      this.$router.push(this.items[index].url);
    },
  },
};
</script>
<style scoped></style>
