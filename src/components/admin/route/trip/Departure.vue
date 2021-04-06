<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-btn @click="next()" :key="keyBtnFab" color="redintense" dark absolute bottom right fab v-if="$vuetify.breakpoint.smAndDown && showNext">
          <v-icon>arrow_forward</v-icon>
        </v-btn>
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height align-center>
                  <v-card width="580" class="transparent" flat>
                    <v-flex xs12>
                      <div class="text-xs-center subhead">
                        <h1 class="textpres2--text font-weight-bold" v-if="route.modalTour == 'packages-user'">¿De qué ciudad envías?</h1>
                        <!-- <h1 class="textpres2--text font-weight-bold" v-else>¿De dónde sales?</h1> -->
                        <h1 class="textpres2--text font-weight-bold" v-else>¿De qué ciudad sales?</h1>
                      </div>
                    </v-flex>
                    <v-flex xs12>
                      <places v-model="route.departure.search.name" ref="lugares" placeholder="P. Ej. Cuenca" @change="handleChangePlace" :options="{language: 'es', countries: ['ec'], type: 'city', apiKey: 'EXAMPLE_CREDENTIAL_FFD62AC7_NOT_VALID', appId: 'plPDIG46ZYXW'}"></places>
                    </v-flex>
                    <v-flex xs12 text-xs-center hidden-sm-and-down v-if="showNext" mt-5>
                      <v-btn dark color="btn-pri" @click="next()">Continuar</v-btn>
                    </v-flex>
                  </v-card>
                </v-layout>
              </v-slide-y-transition>
            </v-flex>
          </v-layout>
        </v-container>
      </div>
    </div>
  </div>
</template>
<script>
require('../../../../../static/css/style.css')
import { _ } from 'underscore';
import {
  HTTP,
  MEETING_PLACE,
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID,
  OPTIONS_PLACES
} from '../../../../app.config';
import store from '../../../../store'
import Places from "vue-places";

export default {
  name: 'create-route-departure',
  components: {
    Places
  },
  data() {
    return {
      keyBtnFab: 1,
      showNext: false,
      optionsPlaces: OPTIONS_PLACES,
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      route: { departure: { search: { value: '' } } },
      keyPlace: 500,
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false
    }
  },
  filters: {

  },
  computed: {

  },
  beforeRouteEnter(to, from, next) {
    if (from.name !== 'type-tour' && from.name !== 'modal-tour-user' &&
      from.name !== 'arrival' && from.name !== 'offer-trip-passenger' &&
      from.name !== 'offer-trip-package') {
      localStorage.setItem("route", {});
      next('/' + localStorage.getItem('domain') + '/admin/routes/new/type-tour')
    } else {
      next()
    }
  },
  watch: {

  },
  created() {
    this.route = JSON.parse(localStorage.getItem('route'));
    this.showNext = this.route.departure.search.name ? true : false;

  },
  mounted() {

    this.$refs.lugares.$el.focus();
    this.keyBtnFab++;
  },
  methods: {
    next() {
      if (MEETING_PLACE) {
        this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/departure/meeting')
      } else {
        this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/arrival')
      }
    },
    setMeetingPlace(latlng) {
      let place = {}
      const actionScope = `loader`;
      var places = algoliasearch.initPlaces(PLACES_ALGOLIA_API_ID, PLACES_ALGOLIA_TOKEN);
      places.reverse({
        aroundLatLng: latlng.lat + ',' + latlng.lng,
        hitsPerPage: 1
      }).then(result => {
        // console.log(result)
        let hits = result.hits[0];
        let city = hits.city ? hits.city.default[0] : hits.locale_names.default[0];
        var direccion = {
          country: hits.country.default,
          administrative: hits.administrative ? hits.administrative[0] : '',
          county: hits.county.default ? hits.county.default[0] : '',
          city: city,
          name: hits.locale_names.default[0],
          postcode: hits.postcode ? hits.postcode[0] : '',
          isCity: hits.is_city
        }
        direccion.name = (direccion.city == direccion.name) ? 'Centro' : direccion.name;
        let name =
          direccion.country +
          ", " +
          direccion.administrative +
          ", " +
          direccion.city;
        let nom = direccion.city;
        let shortName = direccion.name + ', ' + nom
        place.city = nom;
        place.administrative = direccion.administrative;
        place.country = direccion.country;
        place.county = direccion.county;
        place.postcode = direccion.postcode;
        place.street = (direccion.city == direccion.name) ? 'Centro' : direccion.name;
        place.name = shortName;
        place.latlng = latlng;
        place.description = '';
        place.label =
          place.name +
          ", " +
          place.administrative +
          ", " +
          place.country;
        place.value = place.label;
        place.type = 'street';
        let defaultTz = {
          abbreviation: "ECT",
          zoneName: "America/Guayaquil"
        }
        place.timezone = defaultTz;

        this.route.departure.meeting.place = place;
        localStorage.setItem("route", JSON.stringify(this.route));
        this.$store.dispatch(`${actionScope}/hide`);
        this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/arrival')

      });
    },
    handleChangePlace(val) {
      this.showNext = false;
      if (val.name) {
        try {
          this.route.departure.search = val;
          this.route.departure.meeting.place = {}
          localStorage.setItem("route", JSON.stringify(this.route));
          if (this.route.departure.search.name) {
            // console.log("cambiando de ruta")
            if (MEETING_PLACE) {
              this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/departure/meeting')
            } else {
              this.setMeetingPlace(val.latlng)
            }
          }
        } catch (error) {
          console.log(error)
        }
      }
    }
  }
};

</script>
<style>
.v-btn--bottom.v-btn--absolute {
  bottom: 30px !important;
}

.ap-input:hover {
  border: 1px solid #fff ! important;
}

.ap-input {
  border: 1px solid #fff ! important;
  border-radius: 16px ! important;
  /*background-color: #f1f2f6 ! important;*/
  background-color: rgb(237, 237, 237) ! important;
  height: 64px ! important;
  color: rgb(5, 71, 82) !important;
  font-weight: 400px !important;
}

.general-font {
  font-family: 'Ubuntu', sans-serif ! important;
}

.ap-dropdown-menu {
  width: 100%;
  background: #ffffff;
  box-shadow: none !important;
  margin-top: 10px;
  overflow: hidden;
  padding-left: 15px;
  padding-right: 15px;
}

.ap-suggestion {
  padding-right: 30px !important;
  color: rgb(5, 71, 82) !important;
  font-weight: 400 !important;
  font-size: 15px !important;
  height: 48px;
  line-height: 48px;
}

.ap-suggestion-icon {
  margin-right: 0px;
  color: rgb(112, 140, 145) !important;
}



.ap-suggestion-icon svg {
  height: 0px;
  width: 0px;
  fill: rgb(112, 140, 145) !important;
}

.ap-address {
  font-size: smaller;
  margin-left: 12px;
  color: rgb(112, 140, 145) !important;
}

.ap-footer {
  opacity: 0;
  height: 0px ! important;
  width: 0px;
}

.ap-suggestion ::after {
  height: 48px;
  line-height: 48px;
  align-items: center;
  align-content: center;
  /*content: "" !important;*/
  color: rgb(112, 140, 145) !important;
  /*margin-right: 20px  !important;*/
  position: absolute;
  right: 0;
  font-size: 32px;

  z-index: 2;
  padding-right: 30px !important;
  /* content: url("data:image/svg+xml;charset=UTF-8, <svg xmlns='http://www.w3.org/2000/svg' version='1.1' height='100' width='100'><circle cx='50' cy='50' r='40' stroke='black' stroke-width='3' fill='red' /></svg>") !important;*/
  content: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' width='24' height='24' aria-hidden='true'%3E%3Cpolyline fill='none' stroke='%23708C91' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' stroke-miterlimit='10' points='9 18 15 12 9 6'%3E%3C/polyline%3E%3C/svg%3E") !important;

}

</style>
