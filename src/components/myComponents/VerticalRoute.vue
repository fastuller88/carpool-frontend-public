<template>
  <div>
    <div class="kirk-stepper kirk-stepper-small sc-jwKygS CuWDo price-stepper">
      <div class="kirk-stepper-left-addon">
        <div class="kirk-itinerary-root sc-gqjmRU dDuRPF">
          <ul class="kirk-itinerary--noTime kirk-itinerary--highlightRoad">
            <li class="kirk-itineraryLocation sc-gzVnrw lgOTzR" itemprop="location" itemscope="" itemtype="http://schema.org/Place">
              <!-- <meta itemprop="name" content="Sevilla"> -->
              <!-- <meta itemprop="address" content="Sevilla"> -->
              <div class="kirk-itineraryLocation-wrapper">
                <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
                  <div class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet" aria-hidden="true"></div>
                  <div class="kirk-itineraryLocation-road"></div>
                </div>
                <div class="kirk-itineraryLocation-label">
                  <p class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text textpres--text subheading font-weight-bold">{{departure.city}}</p>
                  <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{departure.street}}</p>
                </div>
              </div>
            </li>

            <li v-for="stop in stops" class="kirk-itineraryLocation sc-gzVnrw lgOTzR" itemprop="location" itemscope="" itemtype="http://schema.org/Place">
              <meta itemprop="name" content="Sevilla">
              <meta itemprop="address" content="Sevilla">
              <div class="kirk-itineraryLocation-wrapper">
                <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
                  <div class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet" aria-hidden="true"></div>
                  <div class="kirk-itineraryLocation-road"></div>
                </div>
                <div class="kirk-itineraryLocation-label">
                  <p class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text textpres--text subheading font-weight-bold">{{stop.city}}</p>
                  <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{stop.street}}</p>
                </div>
              </div>
            </li>




            <li class="kirk-itineraryLocation kirk-itineraryLocation--arrival sc-gzVnrw lgOTzR" itemprop="location" itemscope="" itemtype="http://schema.org/Place">
              <!-- <meta itemprop="name" content="Madrid"> -->
              <!-- <meta itemprop="address" content="Madrid"> -->
              <div class="kirk-itineraryLocation-wrapper">
                <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
                  <div class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet" aria-hidden="true"></div>
                </div>
                <div class="kirk-itineraryLocation-label">
                  <p class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text textpres--text subheading font-weight-bold">{{arrival.city}}</p>
                  <p class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text" style="color: rgb(5, 71, 82);">{{arrival.street}}</p>                  
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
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

  },
  created() {

  },
  mounted() {
    console.log(this.route);
    console.log('this.route');
    this.departure = this.route[0];
    this.arrival = this.route[this.route.length - 1];    
    if(this.route.length > 2){
      this.stops = _.filter(this.route, (stop, index)=>{
        return index > 0 && index < this.route.length - 1
      })
    }

  }
};

</script>
<style scoped>
.CuWDo.kirk-stepper-small {
  /*padding: 12px 0px;*/
  padding: 0px 0px;
}

.CuWDo {
  display: flex;
  position: relative;
}

.CuWDo .kirk-stepper-left-addon {
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  flex: 1 1 0%;
}

.dDuRPF {
  padding-top: 0px;
}

ol,
ul {
  list-style: none;
  padding-left: 0px ! important;
}

ul {
  display: block;
  list-style-type: disc;
  margin-block-start: 1em;
  margin-block-end: 1em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  padding-inline-start: 40px;
}

.dDuRPF li {
  position: relative;
  list-style-type: none;
}

.dDuRPF .kirk-itineraryLocation-wrapper {
  padding: 0px;
}

.lgOTzR .kirk-itineraryLocation-wrapper {
  display: flex;
  padding: 8px 0px;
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

.dDuRPF .kirk-itinerary--highlightRoad .kirk-itineraryLocation-road {
  background-color: rgb(5, 71, 82);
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

.dDuRPF .kirk-itineraryLocation-label {
  padding-bottom: 16px;
}

.lgOTzR .kirk-itineraryLocation-label {
  min-width: 0px;
  flex: 1 1 0%;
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
  color: rgb(5, 71, 82);
  font-size: 18px;
  line-height: 20px;
}

.dDuRPF li {
  position: relative;
  list-style-type: none;
}

.dDuRPF .kirk-itineraryLocation-wrapper {
  padding: 0px;
}

.lgOTzR .kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
}

.CuWDo .kirk-stepper-left-addon .kirk-itineraryLocation--arrival .kirk-itineraryLocation-label {
  padding-bottom: 0px;
}

.lgOTzR .kirk-itineraryLocation-label {
  min-width: 0px;
  flex: 1 1 0%;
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

.dDuRPF .kirk-itineraryLocation-wrapper {
  padding: 0px;
}

.cxprdv.kirk-text-title,
.cxprdv.kirk-text-titleStrong {
  font-size: 18px;
  line-height: 20px;
}

.cxprdv {
  margin: 0px;
}

.cxprdv {
    font-weight: 400;
    margin: 0px;
}
.cxprdv.kirk-text-caption {
    color: rgb(112, 140, 145);
    font-size: 13px;
    line-height: 16px;
}


</style>
