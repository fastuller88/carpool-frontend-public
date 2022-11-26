<template>
  <div>
    <div class="kirk-itinerary-root sc-gqjmRU dDuRPF">
      <ul class="kirk-itinerary--noTime">
        <li class="kirk-itineraryLocation kirk-itinerary-addon kirk-itinerary-addon--from">
          <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
            <div class="kirk-bullet kirk-bullet--addon sc-bxivhb eCNXKr kirk-itineraryLocation-bullet" aria-hidden="true"></div>
            <div class="kirk-itineraryLocation-road" aria-hidden="true"></div>
          </div>
          <div class="kirk-itineraryLocation-label">
            <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv" style="color: rgb(221, 221, 221);">{{departure.city}}</p>
          </div>
        </li>
        <li v-for="(stop, index) in stops" class="kirk-itineraryLocation kirk-itineraryLocation--arrival kirk-itineraryLocation--withToAddon sc-gzVnrw lgOTzR" itemprop="location" itemscope="" itemtype="http://schema.org/Place">
          <!--           <meta itemprop="name" content="Lavapiés, 28012 Madrid, España">
          <meta itemprop="address" content="Madrid"> -->
          <a class="kirk-itineraryLocation-wrapper" @click="click(index+1)">
            <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
              <div class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet" aria-hidden="true"></div>
              <div class="kirk-itineraryLocation-road"></div>
            </div>
            <div class="kirk-itineraryLocation-label">
              <p class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{stop.street}}</p>
              <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{stop.city}}</p>
            </div>
            <div class="kirk-itineraryLocation-chevron"><svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="kirk-icon sc-bZQynM fUhqYW" width="24" height="24" aria-hidden="true">
                <polyline fill="none" stroke="#708C91" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-miterlimit="10" points="9 18 15 12 9 6"></polyline>
              </svg></div>
          </a>
        </li>
        <li class="kirk-itineraryLocation kirk-itinerary-addon kirk-itinerary-addon--to">
          <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
            <div class="kirk-bullet kirk-bullet--addon sc-bxivhb eCNXKr kirk-itineraryLocation-bullet" aria-hidden="true"></div>
          </div>
          <div class="kirk-itineraryLocation-label">
            <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv" style="color: rgb(221, 221, 221);">{{arrival.city}}</p>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
<script>
import * as _ from 'underscore';
export default {
  props: ['route'],
  data() {
    return {
      departure: {},
      arrival: {},
      stops: {},
    }
  },
  watch: {


  },
  methods: {
    click(link){
      console.log(link)
      console.log(this.$router)
      this.$router.push('plan/' + String(link));
    },
  },
  created() {

  },
  mounted() {
    console.log(this.route);
    console.log('this.route');
    this.departure = this.route[0];
    this.arrival = this.route[this.route.length - 1];
    if (this.route.length > 2) {
      this.stops = _.filter(this.route, (stop, index) => {
        return index > 0 && index < this.route.length - 1
      })
    }

  }
};

</script>
<style scoped>
.dDuRPF .kirk-itinerary--noTime .kirk-itinerary-addon {
  margin-left: 0px;
}

.dDuRPF .kirk-itinerary-addon {
  height: 48px;
  display: flex;
  padding-left: 0px;
  margin-left: 58px;
}

.dDuRPF li {
  position: relative;
  list-style-type: none;
}

.dDuRPF .kirk-itinerary-addon .kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
}

.eCNXKr.kirk-bullet--addon {
  border-color: rgb(221, 221, 221);
}



.eCNXKr {
  box-sizing: border-box;
  width: 10px;
  height: 10px;
  background-color: rgb(255, 255, 255);
  border-width: 2px;
  border-style: solid;
  border-color: rgb(5, 71, 82);
  border-image: initial;
  border-radius: 50%;
}

.dDuRPF .kirk-itineraryLocation-label {
  padding-bottom: 16px;
}

.cxprdv.kirk-text-caption {
  color: rgb(112, 140, 145);
  font-size: 13px;
  line-height: 16px;
}

meta {
  display: none;
}

.cxprdv {
  font-weight: 400;
  margin: 0px;
}

.lgOTzR a.kirk-itineraryLocation-wrapper {
  user-select: none;
  -webkit-tap-highlight-color: rgba(221, 221, 221, 0.4);
  background: none;
  text-decoration: none;
}

.dDuRPF .kirk-itineraryLocation-wrapper {
  padding: 0px;
}

.lgOTzR .kirk-itineraryLocation-wrapper {
  display: flex;

}

.lgOTzR .kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
}

.lgOTzR .kirk-itineraryLocation-bullet {
  z-index: 1;
  position: relative;
}

.eCNXKr {
  box-sizing: border-box;
  width: 10px;
  height: 10px;
  background-color: rgb(255, 255, 255);
  border-width: 2px;
  border-style: solid;
  border-color: rgb(5, 71, 82);
  border-image: initial;
  border-radius: 50%;
}

.lgOTzR.kirk-itineraryLocation--withToAddon .kirk-itineraryLocation-road {
  min-height: 48px;
  background-color: rgb(221, 221, 221) !important;
}

.dDuRPF .kirk-itineraryLocation-road {
  display: block;
  width: 4px;
  height: calc(100% - 10px + 4px);
  position: relative;
  top: -1px;
  background-color: rgb(221, 221, 221);
  margin: 0px auto;
}

.lgOTzR .kirk-itineraryLocation-label-text {
  text-overflow: ellipsis;
  overflow: hidden;
}

.cxprdv.kirk-text-bodyStrong,
.cxprdv.kirk-text-subheaderStrong,
.cxprdv.kirk-text-titleStrong {
  font-weight: 500;
}

.cxprdv.kirk-text-title,
.cxprdv.kirk-text-titleStrong {
  font-size: 18px;
  line-height: 20px;
}

.lgOTzR .kirk-itineraryLocation-label-text {
  text-overflow: ellipsis;
  overflow: hidden;
}

.cxprdv.kirk-text-caption {
  color: rgb(112, 140, 145);
  font-size: 13px;
  line-height: 16px;
}

.cxprdv {
  font-weight: 400;
  margin: 0px;
}

.dDuRPF .kirk-itineraryLocation-label {
  padding-bottom: 16px;
}

.lgOTzR .kirk-itineraryLocation-label {
  min-width: 0px;
  flex: 1 1 0%;
}

.lgOTzR .kirk-itineraryLocation-chevron {
  display: flex;
  align-self: center;
}

.fUhqYW {
  fill: rgb(112, 140, 145);
}

polyline[Attributes Style] {
  fill: none;
  stroke: rgb(112, 140, 145);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-miterlimit: 10;
}

.lgOTzR a.kirk-itineraryLocation-wrapper {
  user-select: none;
  -webkit-tap-highlight-color: rgba(221, 221, 221, 0.4);
  background: none;
  text-decoration: none;
}

.dDuRPF .kirk-itineraryLocation-wrapper {
  padding: 0px;
}

.lgOTzR a.kirk-itineraryLocation-wrapper:hover,
.lgOTzR button.kirk-itineraryLocation-wrapper:hover {
  background-color: rgba(221, 221, 221, 0.4);
}

ul, ol {
    padding-left: 0px ! important;
}

</style>
