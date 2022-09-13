<template>
  <div class="page">
<!--     <section class="header-bcf-primary color-header-bcf-primary">
      <div id="fondo" v-bind:style="[styleSearch]" class="hidden-sm-and-down lazy">
        <v-layout justify-center row wrap class="pt-5">
          <v-flex xs12 hidden-sm-and-up style="margin-top:-10px; margin-bottom:-95px">
            <h1 class="white--text text-xs-center font-weight-black mt-5 pt-1 pb-0 pl-2 pr-2">{{ $t('title') }}</h1>
          </v-flex>
          <v-flex xs12 sm6 lg4 md5 xl4 pa-3 pl-4 pr-4 mt-3 v-if="!$vuetify.breakpoint.smAndDown">
            <SearchMain v-if="!$vuetify.breakpoint.smAndDown" :isFlat="isFlat" key="searchWeb" class="mt-5 ml-4" :origen="origen" :destino="destino" :fechaSalida="fechaSalida"></SearchMain>
          </v-flex>
          <v-flex xs12 sm6 lg8 md7 xl8 hidden-xs-only pt-5 pl-2 pr-3 text-xs-center>
            <div class="mt-3 pt-5 radius">
              <h1 class="display-3 white--text  text-xs-center font-weight-black
              general-font">¡Kombicar!</h1>
              <h1 class="headline white--text text-xs-center font-weight-thin general-font">Tú eliges con quién viajar</h1>
            </div>
          </v-flex>
          <v-flex xs12 lg1></v-flex>
        </v-layout>
      </div>
      <div class="hidden-md-and-up pl-3 primary color-search-phone" v-bind:style="[styleSearchPhone]">
        <v-layout justify-center row wrap>
          <v-flex xs12 px-2 mt-5 pt-5>
            <h1 class="display-4  white--text text-xs-left font-weight-black
            general-font">¡Kombi!</h1>
            <h1 class="title white--text text-xs-left font-weight-bold general-font">Tú eliges con quién viajar</h1>
          </v-flex>
        </v-layout>
      </div>
      <div class="gris5" v-if="$vuetify.breakpoint.smAndDown">
        <v-layout justify-center row wrap>
          <v-flex px-3 class="v-sheet--offset">
            <SearchMain v-if="$vuetify.breakpoint.smAndDown" :isFlat="isFlat" key="searchPhone" :origen="origen" :destino="destino" :fechaSalida="fechaSalida"></SearchMain>
          </v-flex>
        </v-layout>
      </div>
    </section> -->
     <HomeBelowFold></HomeBelowFold>
  </div>
</template>
<script>
require('../../static/css/style.css')
import { APP_NAME } from "../app.config"
import SearchMain from  './search/SearchMain'


// const SearchMain = () => import(
//      webpackChunkName: "search-main" 
//   './search/SearchMain'
// );


const HomeBelowFold = () => import(
  /* webpackChunkName: "below-fold" */
  './HomeBelowFold'
);


var list_background = ['image.jpg']
var list_background_phone = ['vaya-llevando-2.jpg','image.jpg']



export default {
  components: { 
    SearchMain,
    HomeBelowFold
  },
  data() {
    return {
      styleBlock: 'container-xl mx-auto',
      isFlat: false,
      isVisibleDetalles: false,
      linkPublishTrip: '/' + localStorage.getItem('domain') + '/admin/routes/new/departure',
      APP_NAME: APP_NAME,
      origen: '',
      destino: '',
      fechaSalida: '',
      randomBackground: list_background[0],
      ciudad: '',
      canton: '',
      styleSearch: {
        "color": 'white',
        "background-image": "",
        "background-repeat": "no-repeat",
        "height": '364px',
        'z-index': '2',
        'background-size': 'cover',
        'background-position': 'center',
        "transition": "background 300ms ease-in 200ms",
      },
      styleSearchPhone: {
        "color": 'white',
        "background-image": "",
        "background-repeat": "no-repeat",
        "height": '216px',
        'z-index': '2',
        "transition": "background 300ms ease-in 200ms",
        'background-size': 'cover',
        'background-position': 'bottom',
        // 'margin-top': '-75px',
        'min-height': '216px',

      },

    }
  },
  methods: {

    getRandomInt(min, max) {
      min = Math.ceil(min)
      max = Math.floor(max)
      return Math.floor(Math.random() * (max - min + 1)) + min
    },
    getRandom() {
      if (this.$vuetify.breakpoint.mdAndDown)
        this.randomBackground = list_background_phone[this.getRandomInt(0, list_background_phone.length - 1)]
      else
        this.randomBackground = list_background[this.getRandomInt(0, list_background.length - 1)]
    },


  },
  created() {
    window.scrollTo(0, 0);
    this.getRandom()
    this.styleSearch["background-image"] = `url("../../static/img/background/${this.randomBackground}")`
    this.styleSearchPhone["background-image"] = `url("../../static/img/background/${this.randomBackground}")`
    this.styleSearchPhone["height"] = 216 + 'px';
    let mt = this.$vuetify.breakpoint.smAndDown ? ' mt-0' : ' mt-5'
    this.styleBlock += mt
  }
};

</script>
<style scoped>

</style>
