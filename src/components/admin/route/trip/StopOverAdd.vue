<template>
  <div id="serachSchedule">
    <div>
      <div class="container-xxl">
        <v-container grid-list-md fill-height>
          <v-layout wrap justify-center row fill-height>
            <v-flex xs12>
              <v-slide-y-transition>
                <v-layout wrap justify-center row fill-height>
                  <v-card width="580" class="transparent" flat>
                    <!--                     <v-flex xs12 mb-3>
                      <div class="text-xs-center subhead">
                        <span class="display-2 textpres2--text font-weight-bold">¿A dónde vas?</span><br />
                      </div>
                    </v-flex> -->
                    <v-flex xs12 mb-3>
                      <SearchPlace
                        v-model="stopover.search.value"
                        ref="lugares"
                        @change="handleChangePlace"
                      ></SearchPlace>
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
require("../../../../../static/css/style.css");
import * as _ from "underscore";
import {
  OPTIONS_PLACES,
  MEETING_PLACE,
} from "../../../../app.config";
import store from "../../../../store";
import SearchPlace from "../../../searchPlace/SearchPlace";

export default {
  name: "create-route-stopover-add",
  components: {
    SearchPlace,
  },
  data() {
    return {
      optionsPlaces: OPTIONS_PLACES,
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      route: {
        stopover: [
          {
            meeting: {
              place: { name: "" },
            },
          },
        ],
      },
      stopover: { search: { value: "" }, meeting: { place: { name: "" } } },
      keyPlace: 500,
      isVisibleAddStopOvers: false,
      schedules: [],
      isTour: false,
      indexStopover: 0,
    };
  },
  filters: {},
  computed: {},
  beforeRouteEnter(to, from, next) {
    let routeFrom = from.name;
    if (routeFrom == "stopover-list") {
      next();
    } else if (routeFrom == "stopover-meeting") {
      let route = JSON.parse(localStorage.getItem("route"));
      let indexStopover = route.stopover.length - 1;
      // delete route.stopover[indexStopover];
      route.stopover.splice(indexStopover, 1);

      localStorage.setItem("route", JSON.stringify(route));
      next("/" + localStorage.getItem("domain") + "/admin/routes/new/stopover");
    } else {
      next(
        "/" + localStorage.getItem("domain") + "/admin/routes/new/departure"
      );
    }
  },
  watch: {},
  created() {},
  mounted() {
    this.$refs.lugares.$el.focus();
    this.route = JSON.parse(localStorage.getItem("route"));
  },
  methods: {
    setMeetingPlace(latlng) {
      let place = {};
      const actionScope = `loader`;
      var places = algoliasearch.initPlaces(null, null);
      places
        .reverse({
          aroundLatLng: latlng.lat + "," + latlng.lng,
          hitsPerPage: 1,
        })
        .then((result) => {
          console.log(result);
          let hits = result.hits[0];
          let city = hits.city
            ? hits.city.default[0]
            : hits.locale_names.default[0];
          var direccion = {
            country: hits.country.default,
            administrative: hits.administrative ? hits.administrative[0] : "",
            county: hits.county.default ? hits.county.default[0] : "",
            city: city,
            name: hits.locale_names.default[0],
            postcode: hits.postcode ? hits.postcode[0] : "",
            isCity: hits.is_city,
          };
          direccion.name =
            direccion.city == direccion.name ? "Centro" : direccion.name;
          let name =
            direccion.country +
            ", " +
            direccion.administrative +
            ", " +
            direccion.city;
          let nom = direccion.city;
          let shortName = direccion.name + ", " + nom;
          place.city = nom;
          place.administrative = direccion.administrative;
          place.country = direccion.country;
          place.county = direccion.county;
          place.postcode = direccion.postcode;
          place.street =
            direccion.city == direccion.name ? "Centro" : direccion.name;
          place.name = shortName;
          place.latlng = latlng;
          place.description = "";
          place.label =
            place.name + ", " + place.administrative + ", " + place.country;
          place.value = place.label;
          place.type = "street";
          let defaultTz = {
            abbreviation: "ECT",
            zoneName: "America/Guayaquil",
          };
          place.timezone = defaultTz;

          let indexStopOver = this.route.stopover.length - 1;
          this.route.stopover[indexStopOver].meeting.place = place;
          localStorage.setItem("route", JSON.stringify(this.route));
          this.$store.dispatch(`${actionScope}/hide`);
          this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/stopover");
        });
    },
    newSetMeetingPlace(place) {
      let indexStopOver = this.route.stopover.length - 1;
      this.route.stopover[indexStopOver].meeting.place = place;
      localStorage.setItem("route", JSON.stringify(this.route));
      this.$router.push(this.COMPANY_DOMAIN + "/admin/routes/new/stopover");
    },
    handleChangePlace(val) {
      if (val.name) {
        this.stopover.search = val;
        this.stopover.meeting.place = {};
        this.route.stopover.push(this.stopover);
        let indexStopOver = this.route.stopover.length - 1;
        localStorage.setItem("route", JSON.stringify(this.route));
        if (MEETING_PLACE && this.route.modalMeeting === "meeting") {
          this.$router.push(
            this.COMPANY_DOMAIN +
              "/admin/routes/new/stopover/meeting/" +
              indexStopOver
          );
        } else {
          //depreacted cause algolia ends
          /*this.setMeetingPlace(val.latlng)*/
          // this is the new version after algolia end
          this.newSetMeetingPlace(val);
        }
      }
    },
  },
};
</script>
<style>
/*.theme--light.v-icon {
  color: #a1a9c3 ! important;
}
*/
.v-menu__content {
  z-index: 99999 !important;
}

.v-input__prepend-inner {
  margin-top: 12px !important;
}

.ap-input:hover {
  border: 1px solid #fff !important;
}

.ap-input {
  border: 1px solid #fff !important;
  border-radius: 16px !important;
  background-color: rgb(237, 237, 237) !important;
  height: 64px !important;
}
</style>
