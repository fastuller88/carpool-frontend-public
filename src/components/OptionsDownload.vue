<template>
  <v-dialog v-model="show" max-width="360" persistent :fullscreen="true">
    <v-layout
      row
      wrap
      fill-height
      align-center
      justify-center
      class="primary"
      py-5
      px-2
    >
      <v-layout
        row
        wrap
        fill-height
        align-center
        justify-center
        class="primary container-sm"
      >
        <v-flex xs12 text-xs-center align-center>
          <img src="../../static/img/logos/splashlogo.png" width="200" />
        </v-flex>
        <v-flex xs12 px-0 text-xs-center>
          <!--
          <span class="white--text title"
            >Conectamos personas que viajan en su auto y tienen asientos libres,
            con aquellas que viajan al mismo lugar y necesitan esos asientos.
          </span>
          -->

        <span
          style="font-size:20px !important; line-height:0px"
          class="white--text text-xs-left general-font font-weight-regular"
        >
          Conectando
          <strong>viajes</strong>,<br />creando<br /><strong
            >experiencias</strong
          >
        </span>
        </v-flex>
        <v-flex xs12>
          <v-list class="primary">
            <template>
              <v-list-tile @click="goto('android')">
                <v-list-tile-action>
                  <img
                    src="../../static/img/ilustraciones/android-white.png"
                    height="24"
                  />
                </v-list-tile-action>
                <v-list-tile-content class="text-xs-left">
                  <v-list-tile-title class="white--text"
                    >Descarga la App en Android</v-list-tile-title
                  >
                </v-list-tile-content>
                <v-spacer></v-spacer>
                <v-icon color="textgreen">fas fa-angle-right</v-icon>
              </v-list-tile>
              <v-list-tile @click="goto('ios')">
                <v-list-tile-action>
                  <img
                    src="../../static/img/ilustraciones/ios-white.png"
                    height="24"
                  />
                </v-list-tile-action>
                <v-list-tile-content class="text-xs-left">
                  <v-list-tile-title class="white--text"
                    >Descarga la App en iOS</v-list-tile-title
                  >
                </v-list-tile-content>
                <v-spacer></v-spacer>
                <v-icon color="textgreen">fas fa-angle-right</v-icon>
              </v-list-tile>
              <v-list-tile @click="goto('web')">
                <v-list-tile-action>
                  <img
                    src="../../static/img/ilustraciones/internet-white.png"
                    height="24"
                  />
                </v-list-tile-action>
                <v-list-tile-content class="text-xs-left">
                  <v-list-tile-title class="white--text"
                    >Ir al sitio web</v-list-tile-title
                  >
                </v-list-tile-content>
                <v-spacer></v-spacer>
                <v-icon color="textgreen">fas fa-angle-right</v-icon>
              </v-list-tile>
            </template>
          </v-list>
        </v-flex>
      </v-layout>
    </v-layout>
  </v-dialog>
</template>

<script>
require("../../static/css/style.css");

export default {
  data() {
    return {
      show: true,
    };
  },
  watch: {},
  methods: {
    goto(platform) {
      if (platform === "android") {
        window.location.href =
          "https://play.google.com/store/apps/details?id=com.kombicar";
      }

      if (platform === "ios") {
        window.location.href = "https://apps.apple.com/us/app/kombicar/id1666369736";
      }

      if (platform === "web") {
        this.$router.replace("/?device=web")
      }

    },
  },
  created() {},
};
</script>

<style></style>
