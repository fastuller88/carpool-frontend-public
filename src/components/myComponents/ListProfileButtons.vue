<template>
  <div>
    <v-list two-line>
      <template v-for="(item, index) in items" >
        <v-list-tile @click="click(item._id)" v-if="!item.track">
          <v-list-tile-content class="text-xs-left">
            <v-list-tile-title class="textpres--text text-xs-left"><h4 class="font-weigth-black">{{item.name}}</h4></v-list-tile-title>
            <v-list-tile-sub-title>
              <v-icon color="textpres3" small>fas fa-star</v-icon><span class="ml-2 textpres3--text">{{item.ranking.total}}/5.0</span>
              <span class="textpres3--text "> - {{item.total_comments}} opiniones</span><br />
            </v-list-tile-sub-title>
          </v-list-tile-content>
          <v-list-tile-avatar>
            <img key="keyAvatar" :src="avatar(item)">
          </v-list-tile-avatar>
          <v-list-tile-action>
            <v-icon color="textpres3">fas fa-angle-right</v-icon>
          </v-list-tile-action>
        </v-list-tile>

        <v-list-tile @click="click(item._id)" v-else>
          <v-list-tile-content class="text-xs-left">
            <v-list-tile-title class="textpres--text text-xs-left font-weigth-black"><h4 class="font-weigth-black">{{item.name}}</h4></v-list-tile-title>
            <v-list-tile-sub-title>
              <span class="textpres3--text ">{{item.track}}</span><br />
            </v-list-tile-sub-title>
          </v-list-tile-content>
          <v-list-tile-avatar>
            <img key="keyAvatar" :src="avatar(item)">
          </v-list-tile-avatar>
          <v-list-tile-action>
            <v-icon color="textpres3">fas fa-angle-right</v-icon>
          </v-list-tile-action>
        </v-list-tile>
      </template>      
    </v-list>
  </div>
</template>
<script>
import * as _ from 'underscore';

import {
  URLWEB
} from '../../app.config';

export default {
  props: {
    items: {
      type: Array,
      default: { name: 'texto default', link: '/', track: '', avatar: '' }
    },
  },
  data() {
    return {
      COMPANY_DOMAIN: '/' + localStorage.getItem('domain'),
      keyAvatar: 1,
    }
  },
  watch: {


  },
  computed: {


  },
  methods: {
    avatar(item) {
      return item.logo ? URLWEB + 'upload/' + item.logo :  URLWEB + 'upload/company_default.svg';
      this.keyAvatar++
    },
    click(link) {
      this.$router.push('/user/profile/' + link)
    }
  },
  created: function() {

    // console.log('lisprofile')
    // console.log(this.items)


  },
  mounted() {


  }
};

</script>
<style>
</style>
