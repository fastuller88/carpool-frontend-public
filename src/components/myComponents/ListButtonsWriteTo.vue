<template>
  <div>
    <v-list>
      <template v-for="(item, index) in items">
        <v-list-tile @click="click(item.tour)">
          <v-list-tile-action v-if="icon !== 'none'">
            <v-icon :class="[color !== 'textpres' ? classObjectColor : classObjectDefault]">{{icon}}</v-icon>
          </v-list-tile-action>
          <v-list-tile-content class="text-xs-left">
            <v-list-tile-title :class="[color !== 'textpres' ? classObjectColor : classObjectDefault]">{{item.text}}</v-list-tile-title>
          </v-list-tile-content>
          <v-spacer></v-spacer>
          <v-icon v-if="icon == 'none'" :color="color">fas fa-angle-right</v-icon>
          </v-layout>
        </v-list-tile>
      </template>
    </v-list>
  </div>
</template>
<script>
import * as _ from 'underscore';
import {
  HTTP,
  APIENDPOINT
} from '../../app.config';
export default {
  props: {
    items: {
      type: Array,
      default: { text: 'texto default', link: '/' , tour: {id:''} }
    },
    color: {
      type: String,
      default: 'textpres'
    },
    icon: {
      type: String,
      default: 'none'
    }
  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      classObjectDefault: 'font-weight-bold textpres--text',
      classObjectColor: 'font-weight-bold ' + this.color + '--text'
    }
  },
  watch: {


  },
  computed: {

  },
  methods: {
    click(tour) {
     
      let receiver = tour;
      // console.log('tour', receiver)
      let idTrack = this.$route.params.idTrack;
      let track = tour.route.tracks[idTrack];
      let origin = track.lugar_origen.city;
      let arrival = track.lugar_destino.city;

      let data = {
        sender: localStorage.getItem('companyId'),
        senderName: localStorage.getItem('name'),
        receiver: tour.id_company._id,
        idTour: tour._id,
        departure: track.departure,
        dateTour: tour.date,
        idTrack: idTrack,
        origin: origin,
        arrival: arrival,
        zoneName: tour.route.tracks[idTrack].lugar_origen.timezone.zoneName,
        message: ''
      }
      if(localStorage.getItem('domain')){
      HTTP.post('writeTo', data)
        .then(response => {
          // console.log("mensaje enviado")
          this.$router.push(this.COMPANY_DOMAIN + '/admin/messages/chat/'+response.data.data._id)
          // console.log(response)
        })
        .catch(e => {
          console.log(e)
        })
      }else{
        this.$router.push(`/search/chat/trip/info/${tour._id}/track/${idTrack}/${this.$route.params.totalPassangers}`);
      }

    }
  },
  created: function() {



  },
  mounted() {
    // console.log(this.color)
  }
};

</script>
<style scoped>
</style>
