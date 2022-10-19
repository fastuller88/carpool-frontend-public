<template>
  <div>
    <section :class="$vuetify.breakpoint.xsOnly ? '' : 'mt-5'">
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-center class="text-xs-left">
          <!-- <v-flex xs12 sm12 md4 lg4 xl4 pr-5 mb-5> -->
          <v-flex xs12 sm12 md12 lg12 xl12 mt-3>
            <h1 class="title-why textpres2--text font-weight-black">¿Por qué {{APP_NAME}}?</h1>
            <br /><br />
            <span class="text-why textpres3--text font-weight-thin">
              <!-- Ser generosos, contaminar y consumir menos, son esfuerzos que hacen que el mundo sea un mejor lugar para vivir. Por ello, vimos necesario crear un grupo que nos permita ofrecer espacios en nuestros vehículos, en nuestro próximo viaje. A todos, de seguro, nos hace falta un poco de compañía, y a otros ahorrarnos unas horas de viaje.
 -->
              Compartir un lugar en tu vehículo, hace de tu viaje algo
              extraordinario y enriquecedor. Muchas personas interesantes están
              esperando acompañarte en tu próxima salida. Viajar mientras haces
              amigos, es viajar con Kombicar
            </span>
          </v-flex>
        </v-layout>
        <v-layout row wrap v-if="!isLogin">
          <v-flex xs12 text-xs-center text-md-left mt-3>
            <v-btn style="height:64 px" @click="$router.push('/account/signup')" dark round color="button-completion">Crear mi cuenta {{APP_NAME}}</v-btn>
          </v-flex>
        </v-layout>
        <!--         <v-layout row wrap v-if="accesFromPhone">
          <v-flex xs12 text-xs-center>
            <img height="50" src="static/img/ilustraciones/google-play-badge.svg"></img>
          </v-flex>
        </v-layout> -->
      </div>
    </section>
    <section>
      <div :class="styleBlock">
        <v-flex xs12 text-xs-left>
          <h1 class="title-why textpres2--text font-weight-black">Ventajas</h1>
        </v-flex>
      </div>
      <div class="container-xl mx-auto">
        <v-layout row wrap class="py-4" justify-center>
          <v-flex xs12 lg4 md4 sm4 mb-5>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img height="82" src="../../static/img/ilustrations/undraw_Destination_6jtj.svg"></img>
                  <h2 class="textpres2--text font-weight-black">Sencillo</h2>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading font-weight-regular">
                Accede a miles de viajes y encuentra con rapidez gente cerca de ti con tu mismo destino. Dinos tu dirección y encontraremos el viaje perfecto para ti. Elige con quién quieres viajar y reserva.
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12 lg4 md4 sm4 mb-5>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img height="82" src="../../static/img/ilustrations/undraw_team_ih79.svg"></img>
                  <h2 class="textpres2--text font-weight-black">Comunidad</h2>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading font-weight-regular">
                Todas las cuentas tienen la opción de certificarse para generar mayor confianza. Puedes consultar los perfiles de los usuarios para verificarlos y elegir al anfitrión de tu viaje.
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12 lg4 md4 sm4>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img height="82" src="../../static/img/ilustrations/undraw_reviews_lp8w.svg"></img>
                  <h2 class="textpres2--text font-weight-black">Opiniones</h2>
                </div>
              </v-card-title>
              <v-card-text class="pt-0 textpres3--text text-xs-center subheading font-weight-regular">
                Tus opiniones son muy importantes para la Comunidad. Después de cada viaje podrás evaluar al conductor y él a los viajeros para que las demás personas puedan basar su confianza en tu antigua experiencia.
              </v-card-text>
            </v-card>
          </v-flex>
        </v-layout>
      </div>
    </section>
<!--     <section style="background-color:#5dd167" class="mt-2" v-if="listNextTours.length > 0">
      <div :class="styleBlock">
        <v-layout row wrap justify-left align-center>
          <v-flex xs12>
            <v-layout row wrap align-center>
              <h1 class="text-xs-left white--text font-weight-black">Próximos viajes</h1>
              <v-spacer></v-spacer> -->
              <!-- <h3 class="white--text hidden-xs-only font-weight-regular">Mostrar más</h3> -->
<!--             </v-layout>
          </v-flex>
          <v-flex xs12 v-if="isLoadingNextTours" mt-3>
            <v-layout row wrap>
              <v-flex md3 xs12 v-for="(item, index) in 4" pa-2> -->
                <!-- <LoadingCard class="mx-auto"></LoadingCard> -->
<!--               </v-flex>
            </v-layout>
            <v-flex xs3 v-for="item in 4" px-2>
            </v-flex>
          </v-flex>
          <v-flex xs12 v-else>
            <v-layout row wrap>
              <v-flex xs12 sm6 md4 pa-2 v-for="(item, index) in listNextTours" :key="`nextT${index}`">
                <v-list class="ma-0 pa-0 radius" two-line>
                  <template>
                    <v-list-tile @click="gotoSearch(item)">
                      <v-list-tile-content class="text-xs-left">
                        <v-list-tile-title>
                          <h3 class="textpres--text font-weight-bold">{{item.tramo.replace('-', '»')}}</h3>
                        </v-list-tile-title>
                      </v-list-tile-content>
                      <v-spacer></v-spacer>
                      <h3 class="textgreen--text">${{item.price}}</h3>
                      <v-icon class="ml-4">fas fa-angle-right</v-icon>
                    </v-list-tile>
                  </template>
                </v-list>
              </v-flex> -->
              <!-- <v-flex xs12> -->
                <!-- <h3 class="white--text hidden-sm-and-up font-weight-regular">Mostrar más</h3> -->
<!--               </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </div>
    </section> -->
    <section>
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-center class="text-xs-left mt-3">
          <v-flex xs12 text-xs-left mb-3>
            <h1 class="title-why-h2 textpres2--text">¿Cómo funciona?</h1>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-md-left text-xs-center mt-5 hidden-xs-only>
            <img width="60%" style="border-radius:50%" src="../../static/img/background/voy-llevando.png"></img>
          </v-flex>
          <v-flex xs12 sm6 mt-5>
            <router-link :to="linkPublishTrip">
              <h2 class="bluelight--text">
                <v-icon size="30" color="primary">add_circle_outline</v-icon> !Te llevo!
              </h2 </router-link> <br /><br />
            </router-link>
            <span class="text-why textpres3--text">Si ofreces espacios para viajar, publica tu viaje y el número de asientos disponibles.<br /><br />
            </span>
            <v-flex xs12 text-xs-left>
              <v-btn @click="$router.push(linkPublishTrip)" dark round outline color="primary">Publicar viaje</v-btn>
            </v-flex>
          </v-flex>
          <v-flex xs12 sm6 mt-5>
            <router-link to="/search/car/passanger">
              <h2 class="bluelight--text">
                <v-icon color="primary">fas fa-search</v-icon> ¿Me llevas?
              </h2>
            </router-link>
            <br /><br />
            <span class="text-why textpres3--text">Si necesitas un aventón, busca el destino y el día de tu partida. El dinero que aportes para el viaje será utilizado por el conductor para gastos de combustible y peajes.</span><br /><br />
            <v-flex xs12 text-xs-left>
              <v-btn @click="$router.push('/search/car/passenger')" dark round outline color="primary">Buscar viaje</v-btn>
            </v-flex>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-xs-center mt-5 hidden-xs-only>
            <img width="60%" style="border-radius:50%" src="../../static/img/background/driver.png"></img>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-md-left text-xs-center mt-5 hidden-xs-only>
            <img style="border-radius:50%" width="60%" src="../../static/img/background/doy-llevando.png"></img>
          </v-flex>
          <v-flex xs12 sm6 mt-5>
            <router-link to="/search/car/package">
              <h2 class="bluelight--text">
                <v-icon color="primary">far fa-envelope</v-icon> ¿Me das llevando?
              </h2>
            </router-link> <br /><br />
            <span class="text-why textpres3--text">{{APP_NAME}} también lleva tus sobres y paquetes.<br /><br />
            </span>
            <v-flex xs12 text-xs-left>
              <v-btn @click="$router.push('/search/car/package')" dark round outline color="primary">Enviar encomienda</v-btn>
            </v-flex>
          </v-flex>
        </v-layout>
      </div>
    </section>
<!-- 
    <section>
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-left class="pt-5">
          <v-flex xs12 mb-3>
            <h1 class="title-why textpres2--text font-weight-black">Fácil y rápido</h1>
          </v-flex>
          <v-flex xs12 md4 text-xs-left>
            <v-layout row wrap>
              <v-flex xs12 text-xs-left>
                <h2 class="primary--text">Crea tu cuenta</h2>
              </v-flex>
              <v-flex xs12>
                <h3 class="textpres3--text font-weight-regular">Mira como crear y configurar una cuenta<br />para ir llevando o que te vayan llevando</h3>
              </v-flex>
              <v-flex xs12 mt-3 text-xs-left>
                <youtube :video-id="videos[0]" player-width="333" player-height="200"></youtube>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12 md4 text-xs-left>
            <v-layout row wrap>
              <v-flex xs12 text-xs-left>
                <h2 class="primary--text">Vas llevando - Publica tu viaje</h2>
              </v-flex>
              <v-flex xs12>
                <h3 class="textpres3--text font-weight-regular">Mira como publicar tu viaje <br />para ir llevando</h3>
              </v-flex>
              <v-flex xs12 mt-3 text-xs-left>
                <youtube :video-id="videos[1]" player-width="333" player-height="200"></youtube>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12 md4 text-xs-left>
            <v-layout row wrap>
              <v-flex xs12 text-xs-left>
                <h2 class="primary--text">Busca quien te te pueda llevar</h2>
              </v-flex>
              <v-flex xs12>
                <h3 class="textpres3--text font-weight-regular">Mira como reservar un viaje<br />y elegir al mejor anfitrión de tu aventón</h3>
              </v-flex>
              <v-flex xs12 mt-3 text-xs-left>
                <youtube :video-id="videos[2]" player-width="333" player-height="200"></youtube>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </div>
    </section>
    -->
    <section>
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-center class="pt-5">
          <v-flex xs12 text-xs-center>
            <h1 class="textpres2--text">Seguridad de {{APP_NAME}}</h1>
          </v-flex>
          <v-flex xs12 sm12 md6 lg6 xl6 pr-4 mb-5 text-xs-center pt-3>
            <span class="title-why textpres2--text">Confianza</span><br /><br />
            <img height="70%" width="70%" src="../../static/img/ilustraciones/undraw_Security_on_ff2u.svg"></img>
          </v-flex>
          <v-flex xs12 sm12 md6 lg6 xl6 mb-5>
            <br /><br />
            <span class="text-why textpres3--text">Cuando compartes tu auto con {{APP_NAME}} viajas con un usuario que forma parte de una Comunidad de Confianza. Todos los usuarios tienen certificaciones que garantizan su identidad. Las certificaciones te ayudan a elegir a tu compañero de viaje ideal para que tengas el mejor viaje a través de {{APP_NAME}}.<br /><br />Consulta los perfiles de los conductores para conocer la opinión de otros viajeros que han viajado con ellos.</span><br />
          </v-flex>
        </v-layout>
      </div>
    </section>
    <section :class="styleBlock">
      <div class="container-xl">
        <v-layout align-center justify-center row wrap fill-height class="pb-5">
          <v-flex xs12 text-xs-center mb-5>
            <h1 class="textpres2--text">{{APP_NAME}} está contigo</h1>
          </v-flex>
          <v-flex xs12 md4 mt-3 px-2>
            <v-card class="radius" flat height=450 max-width=380>
              <v-layout row wrap full-width justify-center class="pa-4">
                <v-flex xs12 mt-3>
                  <h3 class="violetalg--text">Granito de arena</h3>
                </v-flex>
                <v-flex xs12 text-xs-center mt-3>
                  <v-icon color="violetalg" x-large>far fa-thumbs-up</v-icon>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class=" textpres2--text">Comunidad</span>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class="text-idea textpres3--text">Ser generosos, contaminar y consumir menos, son esfuerzos que hacen que el mundo sea un mejor lugar para vivir. {{APP_NAME}} permite ofrecer espacios en nuestros vehículos, en nuestro próximo viaje. A todos, de seguro, nos hace falta un poco de compañía, y a otros ahorrarnos unas horas de viaje.
                  </span>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
          <v-flex xs12 md4 mt-3 px-2>
            <v-card class="radius" flat height=450 max-width=380>
              <v-layout row wrap full-width justify-center class="pa-4">
                <v-flex xs12 mt-3>
                  <h3 class="yellowalg--text">Alternativas</h3>
                </v-flex>
                <v-flex xs12 text-xs-center mt-3>
                  <v-icon color="yellowalg" x-large>fas fa-bullhorn</v-icon>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class=" textpres2--text">Trueque</span>
                </v-flex>
                <v-flex xs12 mt-3>
                  <span class="text-idea textpres3--text">El dinero no es la única forma de aportar en el viaje, hay muchas otras maneras. Sorprende al anfitrión de tu próximo viaje.
                  </span>
                </v-flex>
              </v-layout>
            </v-card>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <Footer></Footer>
  </div>
</template>
<script>
// import LeafletGeocoder from 'leaflet-control-geocoder';
import { HTTPFREE, APP_NAME } from '../app.config';
import moment from 'moment'
// import app_footer from './Footer'

// const LoadingCard = () => import(
//   './cards/Loading'
// );


const Footer = () => import(
  /* webpackChunkName: "app-footer" */
  './Footer'
);


export default {
  components: {
    // LoadingCard,
    Footer
  },
  data() {
    return {
      videos: ['eiqjgBaOuh0', '-cXT0a5O2fE', 'tTahGCfuIPA'],
      accesFromPhone: false,
      isLogin: false,
      APP_NAME: APP_NAME,
      styleBlock: 'container-xl mx-auto',
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      linkPublishTrip: '',
      name: '',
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
      ciudad: '',
      canton: '',
      trips: [],
      showMore: false,
    }
  },
  methods: {
    gotoSearch(item) {

      let nameDeparture = item.lugar_origen.city;
      let departureCountry = item.lugar_origen.country;
      let nameArrival = item.lugar_destino.city;
      let arrivalCountry = item.lugar_destino.country;
      let departureDate = moment(item.shortdate, "YYYY-MM-DD").format("DD-MM-YYYY");

      this.$router.push(
        `/search?departure=${nameDeparture}&dcountry=${departureCountry}&arrival=${nameArrival}&acountry=${arrivalCountry}&departure_date=${departureDate}&isreturn=false&return_date=${departureDate}&adult=1&type_departure=city&type_arrival=city&city_departure=${nameDeparture}&city_arrival=${nameArrival}&street_departure=${nameDeparture}&street_arrival=${nameArrival}`
      );



    },
    getLinkTrip(trip) {
      return trip.type + '/' + trip.departure.city + '/' + trip.arrival.city
    },
    goToTour(tour) {
      if (tour.isActiveSaleInternet && tour.hasUnity) {
        let link = tour.company.domain + `/booking/tour/${tour.idTour}/track/${tour.id}`;
        this.$router.push(link);
      }

    },
    getTimeArrived(val) {
      return val.substring(0, 5)
    },
    async getNextTours() {
      this.isLoadingNextTours = true;
      let data = {
        global: true,
        departure: moment().format('DD-MM-YYYY'),
        dateEnd: moment().add("3", "days").format('DD-MM-YYYY')
      };

      HTTPFREE.post('global/all/tours', data, this.config)
        .then(res => {
          // console.log(res)
          this.isLoadingNextTours = false;
          this.listNextTours = res.data;
        }).catch(err => {
          console.log(err);
          this.isLoadingNextTours = false;
          this.listNextTours = [];
        })


    },

  },
  created() {
    this.linkPublishTrip = this.COMPANY_DOMAIN + '/admin/routes/new/departure';
    this.isLogin = localStorage.getItem("token") ? true : false;

  },
  mounted: function() {
    this.getNextTours();


  }
};

</script>
<style scoped>
.v-sheet--offset {
  top: -50px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

.start {
  background-image: url(../..//static/img/ilustraciones/bg_shape.png);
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
  background-image: url(../..//static/img/ilustraciones/hero-4dce6e5e.svg);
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
  background-image: url(../..//static/img/ilustraciones/swoosh-background.svg);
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

.radius {
  border-radius: 2px;
}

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
  font-family: 'Poppins', sans-serif ! important;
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
