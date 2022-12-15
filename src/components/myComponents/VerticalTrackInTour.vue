<template>
  <div>
    <ul class="kirk-itinerary--highlightRoad">
      <li
        v-if="track.departure.isTrackPartOfPath"
        class="kirk-itineraryLocation kirk-itineraryLocation--withTime sc-gzVnrw lgOTzR"
        itemprop="location"
        itemscope=""
        itemtype="http://schema.org/Place"
      >
        <a class="kirk-itineraryLocation-wrapper" @click="click('0')">
          <!-- <time datetime="2020-10-01T08:00:00+02:00"> -->
          <time>
            <div class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv">
              {{ track.departure.departure }}
            </div>
          </time>
          <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
            <div
              class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet"
              aria-hidden="true"
            ></div>
            <div class="kirk-itineraryLocation-road"></div>
          </div>
          <div class="kirk-itineraryLocation-label">
            <p
              class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
              style="color: rgb(5, 71, 82);"
            >
              {{ track.departure.lugar_origen.city }}
            </p>
            <p
              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
              style="color: rgb(5, 71, 82);"
            >
              {{ track.departure.lugar_origen.street }}
            </p>
          </div>
          <div class="kirk-itineraryLocation-chevron">
            <svg
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              class="kirk-icon sc-bZQynM fUhqYW"
              width="24"
              height="24"
              aria-hidden="true"
            >
              <polyline
                fill="none"
                stroke="#708C91"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-miterlimit="10"
                points="9 18 15 12 9 6"
              ></polyline>
            </svg>
          </div>
        </a>
      </li>
      <li
        v-else
        class="kirk-itineraryLocation kirk-itineraryLocation--withTime sc-gzVnrw lgOTzR"
        itemprop="location"
        itemscope=""
        itemtype="http://schema.org/Place"
      >
        <div class="kirk-itineraryLocation-wrapper">
          <time>
            <div class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv"></div>
          </time>
          <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
            <div
              style="background-color: rgb(255, 255, 255); border-color: rgb(221, 221, 221);"
              class="kirk-bullet kirk-bullet--default  sc-bxivhb eCNXKr kirk-itineraryLocation-bullet"
              aria-hidden="true"
            ></div>
            <div
              style="background-color: rgb(221, 221, 221);"
              class="kirk-itineraryLocation-road"
            ></div>
          </div>
          <div class="kirk-itineraryLocation-label">
            <p
              class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
              style="color: rgb(221, 221, 221); font-weight: 400; font-size: 13px; line-height: 16px;"
            >
              {{ track.departure.lugar_origen.city }}
            </p>
            <p
              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
              style="color: rgb(221, 221, 221);"
            ></p>
          </div>
          <div class="kirk-itineraryLocation-chevron"></div>
        </div>
      </li>
      <div v-for="(stop, index) in track.stops" :key="index">
        <li
          v-if="
            stop.isTrackPartOfPath ||
              stop.lugar_origen.city ==
                route.tracks[idTrack].lugar_destino.city
          "
          class="kirk-itineraryLocation kirk-itineraryLocation--withTime sc-gzVnrw lgOTzR"
          itemprop="location"
          itemscope=""
          itemtype="http://schema.org/Place"
        >
          <a class="kirk-itineraryLocation-wrapper" @click="click(index + 1)">
            <time>
              <!-- <time datetime="2020-10-01T08:00:00+02:00"> -->
              <div class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv">
                {{ formattedTime(stop.departure) }}
              </div>
            </time>
            <div
              class="kirk-itineraryLocation-roadContainer"
              aria-hidden="true"
            >
              <div
                class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet"
                :style="
                  stop.lugar_origen.city ==
                  route.tracks[idTrack].lugar_destino.city
                    ? 'background-color: rgb(255, 255, 255)'
                    : ''
                "
                aria-hidden="true"
              ></div>
              <div
                class="kirk-itineraryLocation-road"
                :style="
                  stop.lugar_origen.city ==
                  route.tracks[idTrack].lugar_destino.city
                    ? 'background-color: rgb(221, 221, 221)'
                    : ''
                "
              ></div>
            </div>
            <div class="kirk-itineraryLocation-label">
              <p
                class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                style="color: rgb(5, 71, 82);"
              >
                {{ stop.lugar_origen.city }}
              </p>
              <p
                class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                style="color: rgb(5, 71, 82);"
              >
                {{ stop.lugar_origen.street }}
              </p>
            </div>
            <div class="kirk-itineraryLocation-chevron">
              <svg
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                class="kirk-icon sc-bZQynM fUhqYW"
                width="24"
                height="24"
                aria-hidden="true"
              >
                <polyline
                  fill="none"
                  stroke="#708C91"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-miterlimit="10"
                  points="9 18 15 12 9 6"
                ></polyline>
              </svg>
            </div>
          </a>
        </li>
        <li
          v-else
          class="kirk-itineraryLocation kirk-itineraryLocation--withTime sc-gzVnrw lgOTzR"
          itemprop="location"
          itemscope=""
          itemtype="http://schema.org/Place"
        >
          <div class="kirk-itineraryLocation-wrapper">
            <!-- <time datetime="2020-10-01T08:00:00+02:00"> -->
            <time>
              <div
                class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv"
              ></div>
            </time>
            <div
              class="kirk-itineraryLocation-roadContainer"
              style="background-color: rgb(255, 255, 255); border-color: rgb(221, 221, 221);"
              aria-hidden="true"
            >
              <div
                style="background-color: rgb(255, 255, 255);  border-color: rgb(221, 221, 221);"
                class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet"
                aria-hidden="true"
              ></div>
              <div
                style="background-color: rgb(221, 221, 221); "
                class="kirk-itineraryLocation-road"
              ></div>
            </div>
            <div class="kirk-itineraryLocation-label">
              <p
                class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                style="color: rgb(221, 221, 221); font-weight: 400; font-size: 13px; line-height: 16px;"
              >
                {{ stop.lugar_origen.city }}
              </p>
              <p
                class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
                style="color: rgb(5, 71, 82);"
              ></p>
            </div>
            <div class="kirk-itineraryLocation-chevron"></div>
          </div>
        </li>
      </div>

      <li
        v-if="track.arrival.isTrackPartOfPath"
        class="kirk-itineraryLocation kirk-itineraryLocation--withTime kirk-itineraryLocation--arrival sc-gzVnrw lgOTzR"
        itemprop="location"
        itemscope=""
        itemtype="http://schema.org/Place"
      >
        <!-- <meta itemprop="name" content="Madrid"> -->
        <!-- <meta itemprop="address" content="Madrid"> -->
        <a
          class="kirk-itineraryLocation-wrapper"
          @click="click(route.stops.length - 1)"
        >
          <!-- <time datetime="2020-10-01T13:50:00+02:00"> -->
          <time>
            <div class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv">
              {{ formattedTime(track.arrival.arrival_time) }}
            </div>
          </time>
          <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
            <div
              class="kirk-bullet kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet"
              aria-hidden="true"
            ></div>
          </div>
          <div class="kirk-itineraryLocation-label">
            <p
              class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
              style="color: rgb(5, 71, 82);"
            >
              {{ track.arrival.lugar_destino.city }}
            </p>
            <p
              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
              style="color: rgb(5, 71, 82);"
            >
              {{ track.arrival.lugar_destino.street }}
            </p>
          </div>
          <div class="kirk-itineraryLocation-chevron">
            <svg
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
              class="kirk-icon sc-bZQynM fUhqYW"
              width="24"
              height="24"
              aria-hidden="true"
            >
              <polyline
                fill="none"
                stroke="#708C91"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-miterlimit="10"
                points="9 18 15 12 9 6"
              ></polyline>
            </svg>
          </div>
        </a>
      </li>
      <li
        v-else
        class="kirk-itineraryLocation kirk-itineraryLocation--withTime kirk-itineraryLocation--arrival sc-gzVnrw lgOTzR"
        itemprop="location"
        itemscope=""
        itemtype="http://schema.org/Place"
      >
        <!-- <meta itemprop="name" content="Madrid"> -->
        <!-- <meta itemprop="address" content="Madrid"> -->
        <div class="kirk-itineraryLocation-wrapper">
          <!-- <time datetime="2020-10-01T13:50:00+02:00"> -->
          <time>
            <div class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv"></div>
          </time>
          <div class="kirk-itineraryLocation-roadContainer" aria-hidden="true">
            <div
              style="background-color: rgb(255, 255, 255); border-color: rgb(221, 221, 221);"
              class="kirk-bullet   kirk-bullet--default sc-bxivhb eCNXKr kirk-itineraryLocation-bullet"
              aria-hidden="true"
            ></div>
          </div>
          <div class="kirk-itineraryLocation-label">
            <p
              class="kirk-text kirk-text-titleStrong sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
              style="color: rgb(221, 221, 221); font-weight: 400; font-size: 13px; line-height: 16px;"
            >
              {{ track.arrival.lugar_destino.city }}
            </p>
            <p
              class="kirk-text kirk-text-caption sc-ifAKCX cxprdv kirk-itineraryLocation-label-text"
              style="color: rgb(5, 71, 82);"
            ></p>
          </div>
          <div class="kirk-itineraryLocation-chevron"></div>
        </div>
      </li>
    </ul>
  </div>
</template>
<script>
export default {
  props: {
    track: { default: {}, type: Object },
    route: { default: {}, type: Object },
    idTrack: { default: 0, type: String},
  },
  data() {
    return {
    };
  },
  watch: {},
  methods: {
    formattedTime(time) {
      return time.split(":")[0] + ":" + time.split(":")[1];
    },
    click(link) {
      this.$router.push("?id=" + link);
    },
  },
  mounted() {},
  created() {
  },
};
</script>
<style scoped>
.kirk-itineraryLocation-road {
  display: block;
  width: 4px;
  height: calc(100% - 10px + 4px);
  position: relative;
  top: -1px;
  margin: 0px auto;
}

.kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
}

.kirk-itinerary--highlightRoad .kirk-itineraryLocation-road {
  background-color: rgb(5, 71, 82);
}

.dDuRPF li {
  position: relative;
  list-style-type: none;
}

.lgOTzR {
  position: relative;
  list-style-type: none;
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

.lgOTzR time {
  min-width: 58px;
}

.cxprdv.kirk-text-bodyStrong,
.cxprdv.kirk-text-subheaderStrong,
.cxprdv.kirk-text-titleStrong {
  font-weight: 500;
}

.cxprdv.kirk-text-title,
.cxprdv.kirk-text-titleStrong {
  /*color: rgb(5, 71, 82);*/
  font-size: 18px;
  line-height: 20px;
}

.cxprdv {
  font-weight: 400;
  margin: 0px;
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

.lgOTzR .kirk-itineraryLocation-chevron {
  display: flex;
  align-self: center;
}

.fUhqYW {
  fill: rgb(112, 140, 145);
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

.lgOTzR a.kirk-itineraryLocation-wrapper:hover,
.lgOTzR button.kirk-itineraryLocation-wrapper:hover {
  background-color: rgba(221, 221, 221, 0.4);
}

ul,
ol {
  padding-left: 0px !important;
}

.dDuRPF .kirk-itinerary--highlightRoad .kirk-itineraryLocation-road {
  background-color: rgb(5, 71, 82) !important;
}

.lgOTzR .kirk-itineraryLocation-roadContainer {
  position: relative;
  top: 4px;
  margin-right: 8px;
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

.dDuRPF li {
  position: relative;
  list-style-type: none;
}

.lgOTzR time {
  min-width: 58px;
}

ul,
ol {
  padding-left: 0px !important;
}

.lgOTzR a.kirk-itineraryLocation-wrapper {
  user-select: none;
  -webkit-tap-highlight-color: rgba(221, 221, 221, 0.4);
  background: none;
  text-decoration: none;
}

.kirk-itineraryLocation-label {
  padding-bottom: 16px !important;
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

.lgOTzR.kirk-itineraryLocation--withToAddon .kirk-itineraryLocation-road {
  min-height: 48px;
  background-color: rgb(221, 221, 221) !important;
}

.eCNXKr.kirk-bullet--addon {
  border-color: rgb(221, 221, 221);
}

.dDuRPF .kirk-itinerary--noTime .kirk-itinerary-addon {
  margin-left: 0px;
}

.dDuRPF li {
  position: relative;
  list-style-type: none;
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

.dDuRPF .kirk-itinerary-addon {
  height: 48px;
  display: flex;
  padding-left: 0px;
  margin-left: 58px !important;
}

.dDuRPF li {
  position: relative;
  list-style-type: none;
}

.dDuRPF .kirk-itinerary-addon--from .kirk-itineraryLocation-road {
  background-color: rgb(221, 221, 221);
}

.dDuRPF .kirk-itineraryLocation-road {
  display: block;
  width: 4px;
  height: calc(100% - 10px + 4px);
  position: relative;
  top: -1px;
  margin: 0px auto;
}
</style>
