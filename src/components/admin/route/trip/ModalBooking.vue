<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height align-center>
                  <v-flex xs12 text-center>
                    <v-layout row wrap justify-center row fill-height align-center>
                      <v-card max-width="580" class="transparent" flat>
                        <v-layout row wrap>
                          <v-flex xs12 class="text-xs-center subhead" mt-3>
                            <h1 class="textpres2--text font-weight-bold">¿Quieres que tus viajeros reserven de forma automática?</h1>
                          </v-flex>
                          <v-flex xs12>
                            <v-list two-line>
                              <template>
                                <v-list-tile @click="submit('si')">
                                  <v-list-tile-content class="text-xs-left">
                                    <v-list-tile-title class="textpres2--text text-xs-left">
                                      <h4>Sí</h4>
                                    </v-list-tile-title>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3">fas fa-angle-right</v-icon>
                                  </v-list-tile-action>
                                </v-list-tile>
                                <v-list-tile @click="submit('no')">
                                  <v-list-tile-content class="text-xs-left textpres2--text">
                                    <h4>No, responderé a cada solicitud manualmente</h4>
                                  </v-list-tile-content>
                                  <v-list-tile-action>
                                    <v-icon color="textpres3">fas fa-angle-right</v-icon>
                                  </v-list-tile-action>
                                </v-list-tile>
                              </template>
                            </v-list>
                          </v-flex>
                        </v-layout>
                      </v-card>
                    </v-layout>
                  </v-flex>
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
import axios from 'axios';
require('../../../../../static/css/style.css')
import * as _ from 'underscore';
import {
  HTTP,
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID,
  MBOX_ACC_TOKEN,
  OPTIONS_PLACES
} from '../../../../app.config';
import store from '../../../../store'

export default {
  name: 'create-route-arrival',
  components: {},
  data() {
    return {
      automaticBooking: false,
      routeOrder: {},
      optionsPlaces: OPTIONS_PLACES,
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      route: {
        stopover: [{
          search: {},
          meeting: {}
        }]
      },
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

    if (from.name !== 'prices' && from.name !== 'comment-trip' && from.name !== 'modal-payment-packages' &&
      from.name !== 'package-prices' &&
      from.name !== 'modal-payment'
    ) {
      localStorage.setItem("route", {});
      next('/' + localStorage.getItem('domain') + '/admin/routes/new/departure')
    } else {
      next()
    }

  },
  watch: {
    // automaticBooking(val) {
    //   console.log("cambiando valor a ", val)
    //   this.route.automaticBooking = val;
    //   localStorage.setItem("route", JSON.stringify(this.route));
    // }
  },
  created() {



  },
  mounted() {
    this.route = JSON.parse(localStorage.getItem('route'));
    this.automaticBooking = this.route.automaticBooking;
  },
  methods: {
    submit(val) {
      if (val == 'si') {
        this.automaticBooking = true;
      } else {
        this.automaticBooking = false;
      }
      this.route.automaticBooking = this.automaticBooking;
      localStorage.setItem("route", JSON.stringify(this.route));
      // console.log(this.automaticBooking)
      this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/comment')

    },

  }
};

</script>
<style>
.button-option {
  color: #000 ! important;
  text-transform: uppercase ! important;
  font-size: 14px ! important;
  font-weight: bold ! important;
  letter-spacing: 0.4px ! important;
  line-height: 1 ! important;
  padding: 14px 20px 10px ! important;
  display: inline-block ! important;
  border: 1px solid #0EBEE3 ! important;
  text-align: center ! important;
  border-radius: 20px ! important;
  margin-right: 10px ! important;
  margin-bottom: 10px ! important;
  cursor: pointer ! important;
  z-index: 1 ! important;
  background-color: #fff ! important
    /*background-color: #0EBEE3 ! important;*/
}

</style>
