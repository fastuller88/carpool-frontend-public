<template>
  <v-card flat white>
    <transition name="fade">
      <v-img
        src="static/img/background/bgkombicar9-min.png"
        v-on:load="onLoaded"
        v-show="loaded"
      >
        <v-flex md5 xs7 class="text-xs-center">
          <span
            style="font-size:20px !important; line-height:0px"
            class="textpres--text general-font font-weight-regular
          text-xs-center"
          >
            Conectando
            <strong>viajes</strong>,<br />creando<br /><strong
              >experiencias</strong
            >
          </span>
        </v-flex>
      </v-img>
    </transition>
    <transition name="fade">
      <v-card-text v-show="show && textLoaded">
        <v-flex xs12 style="margin-top:-10px; z-index:1;">
          <v-container fill-height fluid class="px-0">
            <v-layout fill-height>
              <v-flex xs12 align-end flexbox class="px-0">
                <v-layout justify-center row wrap>
                  <v-flex xs12>
                    <span class="textpres2--text text-xs-left"
                      >Conectamos personas que viajan en su
                      <strong>auto</strong> <br />
                      y tienen <strong>asientos libres</strong>, <br />
                      con aquellas que <strong>viajan</strong> al mismo lugar<br />y
                      necesitan esos <strong>asientos</strong>.
                    </span>
                  </v-flex>
                  <v-flex xs12 text-xs-right mt-3 v-if="isWeb">
                    <span class="secondary--text">
                      Descarga la App
                    </span>
                  </v-flex>
                  <v-flex xs12 text-xs-right v-if="isWeb">
                    <a
                      target="_blank"
                      href="https://play.google.com/store/apps/details?id=com.kombicar"
                    >
                      <img
                        src="../../static/img/ilustrations/whitegoogle-play-badge.png"
                        height="38"
                        class="mr-3"
                      />
                    </a>
                    <a
                      target="_blank"
                      href="https://apps.apple.com/us/app/kombicar/id1666369736"
                    >
                      <img
                        src="../../static/img/ilustrations/appstore-download.svg"
                        height="38"
                      />
                    </a>
                  </v-flex>
                  <v-flex xs12 mt-4>
                    <v-divider></v-divider>
                  </v-flex>
                </v-layout>
              </v-flex>
            </v-layout>
          </v-container>
        </v-flex>
      </v-card-text>
    </transition>
  </v-card>
</template>
<script>
require("../../static/css/style.css");

export default {
  data() {
    return {
      show: true,
      visibleIcon: false,
      loaded: false,
      textLoaded: false,
      isWeb: false,
    };
  },
  methods: {
    onLoaded() {
      this.loaded = true;
      setTimeout(() => {
        this.textLoaded = true;

        this.$emit("handlerHeaderIsLoaded");
      }, 300);
    },
  },
  created() {
    setTimeout(() => {
      this.visibleIcon = true;
    }, 300);

    /*this.isWeb = localStorage.getItem("isWeb") === "true";*/
    this.isWeb = localStorage.getItem("isWeb") === "true";

    console.log("isWeb ==>", this.isWeb);
  },
};
</script>

<style scoped>
.fade-enter-active {
  transition: opacity 1s ease-in-out;
}

.fade-enter-to {
  opacity: 1;
}

.fade-enter {
  opacity: 0;
}

.text-why {
  font-weight: 500 !important;
  font-size: 14px;
}
</style>
