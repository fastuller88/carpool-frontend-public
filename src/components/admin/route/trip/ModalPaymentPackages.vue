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
                        <v-flex xs12 class="text-xs-center subhead mb-2">
                          <h1 class="textpres2--text font-weight-bold">¿Recibir dinero por las encomiendas?</h1>
                          <v-flex xs12 text-xs-center mt-3>
                            <v-btn round block style="height:52px" class="button-secondary greenintense--text" @click="submit('money')">Sí</v-btn>
                          </v-flex>
                          <v-flex xs12 text-xs-center>
                            <v-btn round block style="height:52px" class="button-secondary" @click="submit('free')">No</v-btn>
                          </v-flex>
                        </v-flex>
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
  name: 'modal-payment',
  components: {
  },
  data() {
    return {
      keyModalPayment: 500,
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

    if (from.name !== 'packages' && from.name !== 'package-prices' && from.name !== 'modal-booking') {
      localStorage.setItem("route", {});
      next('/' + localStorage.getItem('domain') + '/admin/routes/new/departure')
    } else {
      next()
    }

  },
  watch: {

  },
  created() {


  },
  mounted() {
    this.route = JSON.parse(localStorage.getItem('route'));
    // this.modalPayment = this.route.modalPayment;
    // this.keyModalPayment++
  },
  methods: {
    // submit(val) {
    //   this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/prices')
    // },
    submit(val) {
      if (val == 'money') {
        this.route.moneyForPackages = true;
        this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/package-prices')
      } else {
        this.route.moneyForPackages = false;
         this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/modal-booking')
      }

     

    },    
  }
};

</script>
<style scoped>
.theme--light.v-btn-toggle {
  height: 70px ! important;
}

/*.v-btn-toggle .v-btn:first-child {
  height: 70px! important; 
}*/
.theme--light.v-btn-toggle .v-btn {
  height: 70px ! important;
}

</style>
