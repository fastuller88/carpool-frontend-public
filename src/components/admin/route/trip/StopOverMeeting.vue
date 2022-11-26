<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height class="px-0">
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card class="transparent" flat>
                    <v-layout wrap justify-center row>
                      <v-flex xs12 md6>
                        <v-layout wrap justify-center row class="pb-0 mb-0">
                          <v-flex x12 v-if="showTitle">
                            <div class="text-xs-center">
                              <h1 class="textpres2--text font-weight-bold general-font">¿Dónde dejarás a tus pasajeros?</h1>
                            </div>
                          </v-flex>
<!--                           <v-flex x12 hidden-sm-and-down v-if="!route.stopover[indexStopOver].meeting.place.name">
                            <v-alert outline color="bluelight" icon="info" value="true">
                              <span class="subheading">
                                <strong>Click en el mapa</strong> para ubicar el lugar de encuentro
                              </span>
                            </v-alert>
                          </v-flex> -->

                          <v-flex xs12 text-xs-center px-3>
                            <v-layout row wrap align-center justify-center>
                              <v-flex xs12 v-if="route.stopover[indexStopOver].meeting.place.street" class="text-truncate">
                                <v-list one-line dense>
                                  <template>
                                    <v-list-tile>
                                      <v-list-tile-content class="text-xs-left">
                                        <v-list-tile-title class="textpres2--text text-xs-left" style="display:block; max-width:250px; word-wrap:break-word;">
                                          <h2 class="text-truncate">{{route.stopover[indexStopOver].meeting.place.city}}</h2>
                                        </v-list-tile-title>
                                        <v-list-tile-sub-title class="textpres3--text">
                                          <h3 class="font-weight-regular">{{route.stopover[indexStopOver].meeting.place.street}}</h3>
                                        </v-list-tile-sub-title>
                                      </v-list-tile-content>
                                    </v-list-tile>
                                  </template>
                                </v-list>
                              </v-flex>
                              <v-flex xs12 v-else>
                                <v-list one-line dense>
                                  <template>
                                    <v-list-tile>
                                      <v-list-tile-content class="text-xs-left">
                                        <v-list-tile-title class="textpres2--text text-xs-left" style="display:block; max-width:250px; word-wrap:break-word;">
                                          <span class="textpres3--text">Cargando...</span>
                                        </v-list-tile-title>
                                        <v-list-tile-sub-title class="textpres3--text">
                                        </v-list-tile-sub-title>
                                      </v-list-tile-content>
                                    </v-list-tile>
                                  </template>
                                </v-list>
                              </v-flex>
                            </v-layout>
                          </v-flex>  


<!-- 

                          <v-flex xs12 text-xs-center v-if="!showTitle || ($vuetify.breakpoint.mdAndUp && route.stopover[indexStopOver].meeting.place.name)">
                            <v-layout row wrap align-center justify-center>
                              <v-flex xs12 v-if="route.stopover[indexStopOver].meeting.place.street" class="text-truncate">
                                <v-layout row wrap align-center justify-center>
                                  <v-icon color="textpres2 mr-2">trip_origin</v-icon>
                                  <span :key="keyAddress" class="textpres2--text title px-2 font-weight-bold text-wrap" style="text-transform: uppercase">
                                    {{route.stopover[indexStopOver].meeting.place.city}}</span>
                                  <span class="subheading textpres--text text-wrap">{{route.stopover[indexStopOver].meeting.place.street}}</span>
                                </v-layout>
                              </v-flex>
                              <v-flex xs12 v-else>
                                <v-layout row wrap align-center justify-center>
                                  <span class="textpres2--text title px-2 font-weight-bold">
                                    Obteniendo...</span>
                                </v-layout>
                              </v-flex>
                            </v-layout>
                          </v-flex> -->
                          <v-flex xs12 text-xs-center hidden-sm-and-down mt-5>
                            <v-btn class="btn-pri" dark v-if="route.stopover[indexStopOver].meeting.place.name" @click="submit()">Continuar</v-btn>
                          </v-flex>
                        </v-layout>
                      </v-flex>
                      <v-flex xs12 md6 @click="clickInMap()">
                        <Map who="stop" ref="mapRoute" @next="submit()" :coords="coords" @setPlace="setPlace($event)" @mapIsLoadig="mapIsLoadig($emit)"></Map>
                      </v-flex>
                    </v-layout>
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
import * as _ from 'underscore';
import { HTTP, MBOX_ACC_TOKEN } from '../../../../app.config';
import store from '../../../../store'
import Map from './Map'


export default {
  name: 'create-route',
  components: {
    Map,
  },
  data() {
    return {
      showTitle: true,
      indexStopOver: 0,
      keyAddress: 99,
      coords: [-68.13734351262877, 0],
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      route: {
        departure: {
          search: { value: '' },
          meeting: {
            place: { name: '' }
          }
        }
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
    console.log(from.name)
    if (from.name !== 'stopover-add') {
      localStorage.setItem("route", {});
      next('/' + localStorage.getItem('domain') + '/admin/routes/new/departure')
    } else {
      next()
    }

  },
  watch: {

  },
  created() {
    this.indexStopOver = this.$route.params.idStopOver
    console.log("stopovermeeting")
    console.log(this.$route.params.idStopOver)
    this.route = JSON.parse(localStorage.getItem('route'));
    this.coords = [this.route.stopover[this.indexStopOver].search.latlng.lng, this.route.stopover[this.indexStopOver].search.latlng.lat]
    this.coords = this.route.stopover[this.indexStopOver].meeting.place.city ? [this.route.stopover[this.indexStopOver].meeting.place.latlng.lng, this.route.stopover[this.indexStopOver].meeting.place.latlng.lat] : [this.route.stopover[this.indexStopOver].search.latlng.lng, this.route.stopover[this.indexStopOver].search.latlng.lat]


  },
  mounted() {


  },
  methods: {
    clickInMap() {
      if (this.$vuetify.breakpoint.xsOnly) {
        this.showTitle = false;
        // this.$refs.mapRoute.resize();
      } else {
        this.showTitle = true;
      }


    },
    mapIsLoadig(val) {
      if (val.name) {
        // this.$refs.mapRoute.updateLocationToMap(false, this.route.departure.search);
        if (this.route.stopover.meeting.place.city) {
          this.$refs.mapRoute.addMark(true, this.route.stopover[this.indexStopOver].meeting.place, false);
        }
      }

    },
    submit() {
      this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/stopover')

    },
    setPlace(val) {
      if (val) {
        this.route.stopover[this.indexStopOver].meeting.place = val;
        localStorage.setItem("route", JSON.stringify(this.route));
        this.keyAddress++
      }
    },
  }
};

</script>
<style>

</style>
