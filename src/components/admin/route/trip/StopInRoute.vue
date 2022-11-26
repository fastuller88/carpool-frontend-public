<template>
  <div id="serachSchedule" style="width:100% ! important">
      <Map who="view" ref="mapRoute" :stops="stops" @next="submit()" :mark="indexStop" @setPlace="setPlace($event)" @mapIsLoadig="mapIsLoadig($emit)"></Map>
  </div>
</template>
<script>
require('../../../../../static/css/style.css')
import * as _ from 'underscore';
import { HTTP, MBOX_ACC_TOKEN } from '../../../../app.config';
import store from '../../../../store'
import Map from './MapWithRoute'


export default {
  name: 'create-route',
  components: {
    Map,
  },
  data() {
    return {
      loading: false,
      showTitle: true,
      mapIsLoaded: false,
      keyAddress: 9999,
      coords: null,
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
      isTour: false,
      indexStop: 0,

    }
  },
  filters: {

  },
  computed: {

  },
  watch: {

  },
  created() {
    this.route = JSON.parse(localStorage.getItem('route'));
    this.stops =  this.route.stops;
    this.indexStop = this.$route.params.idStop;

  },
  mounted() {

  },
  methods: {
    mapIsLoadig(val) {
      this.mapIsLoaded = val;
      console.log(val)
      if (val) {
        // this.$refs.mapRoute.updateLocationToMap(false, this.route.departure.search);
        if (this.route.departure.meeting.place.city) {
          this.$refs.mapRoute.addMark(true, this.route.departure.meeting.place, false);
        }
      }

    },
    submit() {
      this.$router.push(this.COMPANY_DOMAIN + '/admin/routes/new/arrival')

    },
    setPlace(val) {
      if (val) {
        this.route.departure.meeting.place = val;
        localStorage.setItem("route", JSON.stringify(this.route));
        this.loading = false;
        this.keyAddress++

      }
    },
  }
};

</script>
<style>

</style>
