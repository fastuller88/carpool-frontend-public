<template>
  <div class="page">
    <section class="header-bcf-primary color-header-bcf-primary">
      <div id="fondo" v-bind:style="[styleSearch]" class="hidden-sm-and-down lazy">
        <v-layout justify-center row wrap class="pt-5">
          <v-flex xs12 hidden-sm-and-up style="margin-top:-10px; margin-bottom:-95px">
            <h1 class="white--text text-xs-center font-weight-black mt-5 pt-1 pb-0 pl-2 pr-2">{{ $t('title') }}</h1>
          </v-flex>
          <v-flex xs12 sm6 lg4 md5 xl4 pa-3 pl-4 pr-4 v-if="!$vuetify.breakpoint.smAndDown">
            <SearchMain :isFlat="isFlat" key="searchWeb" class="mt-5 ml-4" :origen="origen" :destino="destino" :fechaSalida="fechaSalida"></SearchMain>
          </v-flex>
          <v-flex xs12 sm6 lg8 md7 xl8 hidden-xs-only pt-5 pl-2 pr-3 text-xs-center>
            <div class="mt-3 pt-5 radius">
              <h1 class="display-3 white--text  text-xs-center font-weight-black general-font">¡Vaya llevando!</h1>
              <h1 class="headline white--text text-xs-center font-weight-thin general-font">Tú eliges con quién viajar</h1>
            </div>
          </v-flex>
          <v-flex xs12 lg1></v-flex>
        </v-layout>
      </div>
      <div class="hidden-md-and-up pl-3 primary color-search-phone" v-bind:style="[styleSearchPhone]">
        <v-layout justify-center row wrap>
          <v-flex xs12 px-2 mt-3 pt-5>
            <h1 class="display-4  white--text text-xs-left font-weight-black general-font">¡Vaya llevando!</h1>
            <h1 class="title white--text text-xs-left font-weight-bold general-font">Tú eliges con quién viajar</h1>
          </v-flex>
        </v-layout>
      </div>
      <div class="gris5" v-if="$vuetify.breakpoint.smAndDown">
        <v-layout justify-center row wrap>
          <v-flex px-3 class="v-sheet--offset">
            <SearchMain :isFlat="isFlat" key="searchPhone" :origen="origen" :destino="destino" :fechaSalida="fechaSalida"></SearchMain>
          </v-flex>
        </v-layout>
      </div>
    </section>
     <HomeBelowFold></HomeBelowFold>
  </div>
</template>
<script>
require('../../static/css/style.css')
import { APP_NAME } from "../app.config"


const SearchMain = () => import(
  './search/SearchMain'
);


const HomeBelowFold = () => import(
  './HomeBelowFold'
);


var list_background = ['image2.jpg', 'image.jpg', 'image3.jpg']
var list_background_phone = ['vaya-llevando-2.jpg','image2.jpg', 'image.jpg', 'image3.jpg']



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
      isLoadingAffiliates: false,
      isLoadingNextTours: false,
      listServiceTours: [],
      listValidCompanies: '',
      listNextTours: '',
      serviceTour: '',
      config: '',
      origen: '',
      destino: '',
      fechaSalida: '',
      randomBackground: list_background[0],
      urlCiudades: './static/img/img_ciudades/',
      urlFiestas: './static/img/img_fiestas/',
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
    // Scrolls to top when view is displayed
    window.scrollTo(0, 0);
    this.getRandom()
    this.styleSearch["background-image"] = `url("static/img/background/${this.randomBackground}")`
    this.styleSearchPhone["background-image"] = `url("static/img/background/${this.randomBackground}")`
    this.styleSearchPhone["height"] = 216 + 'px';
    let mt = this.$vuetify.breakpoint.smAndDown ? ' mt-0' : ' mt-5'
    this.styleBlock += mt
  }
};

</script>
<style scoped>
.v-sheet--offset {
  top: -85px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

.start {
  background-image: url(/static/img/ilustraciones/bg_shape.png);
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: left top;
}

.options {
  /*  background-image:url(/static/img/ilustraciones/hero-e8c015ff.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.seguridades {
  /*  background-image:url(/static/img/ilustraciones/hero-e5374f0e.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.steps {
  background-image: url(/static/img/ilustraciones/hero-4dce6e5e.svg);
}

.page {
  background-image: linear-gradient(to top, #e9eeff, #fff);
}

.header {
  color: #484848 !important;
  background-repeat: no-repeat;
  min-height: 750px;
  background-size: cover;
  background-position: center;
  /*margin-top: -75px;*/
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
  background-image: url(/static/img/ilustraciones/swoosh-background.svg);
}

/*color: #484848 !important;*/
.-box {
  max-width: 75%;
  text-align: left;
  margin: auto;
}

.text-why {
  font-size: 18px;
  /*line-height: 24px;*/
  /*color: #484848;*/
  font-weight: 450 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.text-idea {
  font-size: 17px;
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 300 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-why {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 700 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-head display-2 {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 600 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-why-h2 {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 600 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

a {
  text-decoration-line: none;
}

.color-caja-infocom-public {
  background-color: #5151c9 !important;
}

.container-info {
  max-width: 1200px;
  margin: auto;
}

.container {
  max-width: 1012px !important;
}

/*.btn-pri {
  background: linear-gradient(#aeb7ff, #5468ff);
  box-shadow: 0 7px 13px -3px rgba(45, 35, 66, 0.3), 0 2px 4px 0 rgba(45, 35, 66, 0.4), inset 0 -2px 0 0 #4b58ba;
  text-shadow: 0 1px 0 #4b5ef0;

}*/

.titulo {
  display: block;
  font-size: 2em;
  margin-block-start: 0.67em;
  margin-block-end: 0.67em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
}

.spa {
  letter-spacing: -0.04em !important;
  line-height: 32px !important;
  font-family: 'Poppins', sans-serif !important;
  letter-spacing: -0.1px !important;

}

/*.radius {
  border-radius: 5px;
}
*/
.display-4 {
  font-size: calc(14px + 4vw) ! important;
}

.display-3 {
  font-size: calc(14px + 3vw) ! important;
}

.display-2 {
  font-size: calc(14px + 2vw) ! important;
}

.display-1 {
  font-size: calc(14px + 1vw) ! important;
}

.color-header-bcf-primary {
  /*background-color: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;*/
}


.header-bcf-primary {
  padding: 0px ! important;
  /*background-image: url(/static/img/ilustraciones/hero-circles-a5159d5b.svg);*/
  /*background-color: blue;*/
  /*background-image: url(/static/img/ilustraciones/undraw_adventure_4hum.svg);*/

}

.general-font {
  font-family: 'Ubuntu', sans-serif ! important;
}

.xYKXuOv-pP {
  color: #292B32 ! important;
  font-size: 22px ! important;
  font-weight: 300 ! important;
  letter-spacing: 1px ! important;
  line-height: 34px ! important;
  -webkit-transform: translateY(-20px) ! important;
  -ms-transform: translateY(-20px) ! important;
  transform: translateY(-20px) ! important;

}

</style>
