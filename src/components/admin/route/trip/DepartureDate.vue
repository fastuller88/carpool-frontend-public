<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-btn @click="submit()" color="redintense" dark absolute bottom right fab v-if="$vuetify.breakpoint.smAndDown">
          <v-icon>arrow_forward</v-icon>
        </v-btn>
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card max-width="580" full-width class="transparent" flat>
                    <v-flex xs12>
                      <div class="text-xs-center subhead">
                        <h1 class="textpres2--text font-weight-bold">¿Cuál es la fecha de partida?</h1>
                      </div>
                    </v-flex>
                    <v-flex xs12>
                      <CalendarForPhones :key="keyDate" prepend="event" placeholder="Fecha salida" v-model="dateSalida"></CalendarForPhones>
                    </v-flex>
                    <v-flex xs12 text-xs-center hidden-sm-and-down>
                      <v-btn dark color="btn-pri" @click="submit()">Continuar</v-btn>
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
import moment from 'moment';
require('../../../../../static/css/style.css')
import * as _ from 'underscore';
import store from '../../../../store'
import CalendarForPhones from '../../../myComponents/CalendarForPhones'


export default {
  name: 'create-route-arrival',
  components: {
    CalendarForPhones
  },
  data() {
    return {
      dateSalida: null,
      routeOrder: {},
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      route: {
        stopover: [{
          search: {},
          meeting: {}
        }]
      },
      keyDate: 500,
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

    if (from.name !== 'plan-route' && from.name !== 'departure-time' && from.name != 'stopover-list' 
      &&  from.name != 'arrival') {
      localStorage.setItem("route", {});
      next('/' + localStorage.getItem('domain') + '/admin/routes/new/departure')
    } else {
      next()
    }

  },
  watch: {
    dateSalida(val) {
      this.route.departureDate = val;
      localStorage.setItem("route", JSON.stringify(this.route));
    }
  },
  created() {



  },
  mounted() {
    this.route = JSON.parse(localStorage.getItem('route'));
    this.dateSalida = this.route.departureDate || moment().format("YYYY-MM-DD");
    console.log(this.dateSalida)
    this.keyDate++
  },
  methods: {
    submit() {
      this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/departure-time')

    },

  }
};

</script>
<style>
.v-btn--bottom.v-btn--absolute {
    bottom: 30px !important;
}
</style>
