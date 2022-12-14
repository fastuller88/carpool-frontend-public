<template>
  <div>
    <div id="searchCar" class="px-2" style="max-width: 600px; margin: auto;">
      <div class="text-xs-center mt-4">
        <h1 class=" textpres2--text font-weight-bold">{{ title }}</h1>
      </div>
      <div
        id="fondo"
        v-bind:style="[styleSearch]"
        class="hidden-sm-and-down lazy"
      >
        <v-layout justify-center row wrap class="pt-5">
          <v-flex
            xs12
            hidden-sm-and-up
            style="margin-top:-10px; margin-bottom:-95px"
          >
            <h1
              class="white--text text-xs-center font-weight-black mt-5 pt-1 pb-0 pl-2 pr-2"
            >
              {{ $t("title") }}
            </h1>
          </v-flex>
          <v-flex xs12>
            <SearchMain
              :modalPackage="isPackage"
              key="searchWeb"
              class="mt-4"
              :origen="origen"
              :isFlat="isFlat"
              :destino="destino"
              :fechaSalida="fechaSalida"
            ></SearchMain>
          </v-flex>
        </v-layout>
      </div>
      <div class="hidden-md-and-up gris5">
        <v-layout justify-center row wrap>
          <v-flex>
            <SearchMain
              :modalPackage="isPackage"
              :isFlat="isFlat"
              key="searchPhone"
              :origen="origen"
              :destino="destino"
              :fechaSalida="fechaSalida"
            ></SearchMain>
          </v-flex>
        </v-layout>
      </div>
    </div>
  </div>
</template>
<script>
require("../../../static/css/style.css");
import axios from "axios";
import { HTTP, APP_NAME } from "../../app.config";

const SearchMain = () =>
  import(/* webpackChunkName: "SearchMain" */ "../search/SearchMain");

var config = {
  headers: { "X-My-Custom-Header": "Header-Value" },
};

export default {
  components: {
    SearchMain,
  },
  data() {
    return {
      title: "¿A dónde quieres ir?",
      isPackage: false,
      isFlat: true,
      origen: "",
      destino: "",
      fechaSalida: "",
      ciudad: "",
      canton: "",
      styleSearch: {
        color: "white",
        "background-image": "",
        "background-repeat": "no-repeat",
        height: "575px",
        "z-index": "2",
        "background-size": "cover",
        "background-position": "center",
        "margin-top": "-75px",
        "min-height": "655px",
      },
      styleSearchPhone: {
        color: "white",
        "background-image": "",
        "background-repeat": "no-repeat",
        height: "216px",
        "z-index": "2",
        transition: "background 300ms ease-in 200ms",
        "background-size": "cover",
        "background-position": "bottom",
        "margin-top": "-75px",
        "min-height": "216px",
      },
    };
  },
  watch: {
    $route(val) {
      this.isPackage = val.params.isPackage == "package" ? true : false;
      this.title = this.isPackage
        ? "¿A dónde quieres enviar?"
        : "¿A dónde quieres ir?";
    },
  },
  methods: {},
  created() {
    this.isPackage = this.$route.params.isPackage == "package" ? true : false;
    this.title = this.isPackage
      ? "¿A dónde quieres enviar?"
      : "¿A dónde quieres ir?";
    // console.log(this.isPackage);
  },
};
</script>
<style>
.header2 {
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  -webkit-font-smoothing: antialiased;
  min-height: 1000px !important;
}

a {
  text-decoration-line: none;
}

.btn-buscar {
  color: #fff !important;
  background-color: #28a745 !important;
  background-image: linear-gradient(
    -180deg,
    #ff595e 0%,
    #e64a4e 90%
  ) !important;
}
</style>
