<template>
  <v-card flat white>
    <transition name="fade">
      <v-img
        src="static/img/background/bgkombicar9-min.png"
        v-on:load="onLoaded"
        v-show="loaded"
      >
        <span
          style="font-size:19px !important; line-height:29px"
          class="textpres--text text-xs-left general-font font-weight-regular"
        >
          conectando
          <strong>VIAJES</strong>,<br />creando<br /><strong
            >EXPERIENCIAS</strong
          >
        </span>
      </v-img>
    </transition>
    <v-card-actions class="px-0">
      <v-spacer></v-spacer>
      <v-btn class="primary--text" icon @click="show = !show">
        <v-icon color="primary" large v-show="visibleIcon && textLoaded">
          {{ show ? "expand_less" : "expand_more" }}
        </v-icon>
      </v-btn>
    </v-card-actions>

    <transition name="fade">
      <v-card-text v-show="show && textLoaded">
        <v-flex xs12 style="margin-top:-10px; z-index:1">
          <v-container fill-height fluid class="px-0">
            <v-layout fill-height>
              <v-flex xs12 align-end flexbox class="px-0">
                <v-layout justify-center row wrap>
                  <v-flex xs12 px-2>
                    <span
                      class="textpres3--text subheading font-weight-regular text-xs-left"
                      >Conectamos personas que viajan en su auto y tienen
                      asientos libres, con aquellas que viajan al mismo lugar y
                      necesitan esos asientos.
                    </span>
                  </v-flex>

                  <v-flex xs12 text-xs-right flexbox>
                    <v-btn
                      @click="$router.push('/we/donate')"
                      small
                      flat
                      class="btn-third-round"
                      color="third"
                    >
                      Pa las colas
                    </v-btn>
                    <v-btn
                      @click="$router.push('/we/more')"
                      dark
                      color="btn-pri-round"
                      >Explícame más</v-btn
                    >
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
</style>
