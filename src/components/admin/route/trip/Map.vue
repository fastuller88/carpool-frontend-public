<template>
  <div id="MapboxContainer" @click="clickInMap">
    <v-flex xs12 ml-4 v-if="showSuggestion">
      <span class="textpres--text"
        >Si quieres precisar la ubicación haz click en el mapa</span
      >
    </v-flex>

    <v-btn
      @click="next()"
      color="redintense"
      dark
      absolute
      bottom
      right
      fab
      v-if="$vuetify.breakpoint.smAndDown && isSetValue"
    >
      <v-icon>arrow_forward</v-icon>
    </v-btn>
    <div id="map">
      <!-- <v-btn class="kirk-button kirk-button-secondary sc-jzJRlG iQyrja preciseAddressMap--button-suggestions"  absolute>text</v-btn> -->
      <!-- <v-btn color="btn-second-round" round dark absolute>Precisa la ubicación haciendo click en el mapa</v-btn> -->
      <!-- <button class="kirk-button kirk-button-secondary sc-jzJRlG iQyrja preciseAddressMap--button-suggestions" type="button">Ver sugerencias</button> -->
    </div>
  </div>
  <!-- <v-btn  id='resizeMap'  @click="resize"></v-btn> -->
</template>
<script>
require("../../../../../static/css/style.css");
import {
  MBOX_ACC_TOKEN,
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID,
  URL_TIMEZINEDB,
  KEY_TIMEZONEDB,
} from "../../../../app.config";
import * as _ from "underscore";
import axios from "axios";

// var unirest = require('unirest');

const mapboxgl = require("mapbox-gl/dist/mapbox-gl.js");
var departureMark = null;
var arrivalMark = null;

var mapSimple;
var myLayer;

export default {
  props: {
    coords: { default: "", type: Array },
    who: { default: "departure", type: String },
  },
  components: {},
  data() {
    return {
      showSuggestion: true,
      isSetValue: false,
      loading: false,
      lnglat: [],
      styleSearch: {
        height: "100px",
        width: "100%",
      },
      address: "",
      heightPhoneInitial: 262,
      heightPhoneAfter: 145,
      heightMenu: 178,
      keyTripMap: 100,
      dialog: false,
      isEdit: false,
      place: {},
      form: {
        label: null,
        data: {},
      },
      apiKey: "EXAMPLE_CREDENTIAL_1D4F8147_NOT_VALID",
      mboxMapNewPlace: null,
      descripcion: null,
      estacion: null,
      itemsTipoParadas: [
        "Terminal Terrestre",
        "Oficina",
        "Aeropuerto",
        "Parada",
      ],
      isVisible: false,
      isValid: false,
      totalName: "",
      rules: {
        required: (value) => !!value || "Requerido",
        max40: (v) => (v ? v.length <= 40 || "Máximo 40 caracteres" : true),
      },
      response: {
        latlng: {
          lat: undefined,
          lng: undefined,
        },
        administrative: undefined,
        city: undefined,
        street: undefined,
        county: undefined,
        country: undefined,
        name: undefined,
        type: undefined,
        timezone: {
          abbreviation: undefined,
          zoneName: undefined,
        },
        value: undefined,
      },
    };
  },
  watch: {},
  computed: {
    formIsValid() {
      return (
        this.place.type && this.place.nameStation && this.place.description
      );
    },
  },
  mounted() {
    let route = JSON.parse(localStorage.getItem("route"));

    let height2Rest = this.heightPhoneInitial;

    // console.log('+++++' + this.who)
    // if (this.who == 'departure') {
    //   height2Rest = route.departure.meeting.place.name == null ? this.heightPhoneInitial : this.heightPhoneAfter;
    //   this.isSetValue = route.departure.meeting.place.name == null ? false : true;
    // } else if (this.who == 'arrival') {
    //   height2Rest = route.arrival.meeting.place.name == null ? this.heightPhoneInitial : this.heightPhoneAfter;
    //   this.isSetValue = route.arrival.meeting.place.name == null ? false : true;
    // } else {
    //   this.isSetValue = route.stopover[route.stopover.length - 1].meeting.place.name == '' ? false : true;
    // }
    this.isSetValue = false;

    const actionScope = `loader`;
    this.$store.dispatch(`${actionScope}/show`);

    console.log("++++ " + this.isSetValue);
    let vm = this;

    this.createMap();

    console.log(height2Rest);

    var mapCanvas = document.getElementsByClassName("mapboxgl-canvas")[0];
    var mapDiv = document.getElementById("map");
    var breakButton = document.getElementById("resizeDiv");
    var fixButton = document.getElementById("resizeMap");

    vm.resize(vm.heightPhoneInitial);
    mapSimple.addControl(new mapboxgl.NavigationControl());
    mapSimple.on("click", (e) => this.changeMarker(e));
    mapSimple.on("style.load", function() {
      if (vm.coords) {
        let point = { lngLat: { lat: vm.coords[1], lng: vm.coords[0] } };
        console.log("coordenandas de eentrada", point);
        vm.resize(vm.heightPhoneInitial);
        vm.changeMarker(point);
      }
      vm.setIsLoading();

      // const actionScope = `loader`;
      // this.$store.dispatch(`${actionScope}/hide`);
    });
    // mapSimple.resize();
  },
  created() {
    try {
      console.log("coords in map create");
      console.log(this.coords);
      this.lnglat = this.coords;
      // if(this)

      // this.styleSearch["height"] = window.innerHeight - 100 + 'px';
      // this.resize();
    } catch (err) {
      console.log(err);
    }
  },
  methods: {
    fillInAddress(place) {
      console.log("filling address", place);
      this.response.latlng.lat = place.geometry.location.lat;
      this.response.latlng.lng = place.geometry.location.lng;
      this.response.type = "street";
      this.response.timezone.abbreviation = "ECT";
      /*this.response.name = place.formatted_address;*/
      this.response.timezone.zoneName = "America/Guayaquil";
      let address1 = "";

      for (const component of place.address_components) {
        const componentType = component.types[0];

        switch (componentType) {
          case "route": {
            this.response.street = component.short_name;
            break;
          }

          case "locality": {
            address1 = `${component.short_name}`;
            this.response.city = component.short_name;
            break;
          }

          case "administrative_area_level_2": {
            this.response.county = component.short_name;
            break;
          }

          case "administrative_area_level_1": {
            address1 += `, ${component.short_name}`;
            this.response.administrative = component.short_name;
            break;
          }

          case "country": {
            address1 += `, ${component.long_name}`;
            this.response.country = component.long_name;
            break;
          }
        }
      }

      this.response.street =
        this.response.street === undefined
          ? "Sin nombre"
          : this.response.street;

      this.response.name = `${this.response.street}, ${this.response.city}, ${this.response.administrative}, ${this.response.country}`;

      this.response.street =
        this.response.city === this.response.name
          ? "Puerta"
          : this.response.street;

      this.response.value = `${this.response.street}, ${address1}`;
    },
    next() {
      this.$emit("next");
    },
    setIsLoading() {
      this.$emit("mapIsLoadig", true);
    },
    resize(val = this.heightPhoneAfter) {
      try {
        console.log("resize", val);
        var mapCanvas = document.getElementsByClassName("mapboxgl-canvas")[0];
        var mapDiv = document.getElementById("map");
        if (window.innerWidth > 600) {
          mapDiv.style.height = this.styleSearch["height"] =
            window.innerHeight - this.heightMenu + "px";
          mapCanvas.style.height = this.styleSearch["height"] =
            window.innerHeight - this.heightMenu + "px";
        } else {
          mapDiv.style.height = this.styleSearch["height"] =
            window.innerHeight - val + "px";
          mapCanvas.style.height = this.styleSearch["height"] =
            window.innerHeight - val + "px";
        }
        mapSimple.resize();
      } catch (err) {
        // const actionScope = `loader`;
        // this.$store.dispatch(`${actionScope}/hide`);
        console.log(err);
      }
    },
    createMap() {
      let vm = this;
      console.log("coors create map");
      console.log(this.lnglat);
      mapboxgl.accessToken = MBOX_ACC_TOKEN;
      mapSimple = new mapboxgl.Map({
        container: "map",
        style: "mapbox://styles/mapbox/streets-v11",
        center: this.coords,
        zoom: 15,
        // pitch: 0,
        // minZoom: 2,
        // maxZoom: 20,
        attributionControl: false,
      });

      // mapSimple.addControl(
      //   new MapboxDirections({
      //     accessToken: mapboxgl.accessToken
      //   }),
      //   'top-left'
      // );
    },
    clickInMap() {
      this.resize(this.heightPhoneAfter);
      this.showSuggestion = false;
    },
    beforeUpdate() {
      if (this.$refs.formPlaces.validate()) {
        this.dialog = !this.dialog;
      }
    },
    changeMarker(e) {
      const actionScope = `loader`;
      this.$store.dispatch(`${actionScope}/show`);
      this.loading = true;
      if (e.lngLat) {
        console.log("convirtiendo para change marker", e);
        console.log(e);
        let stop = {
          latlng: {
            lng: e.lngLat.lng,
            lat: e.lngLat.lat,
          },
        };
        this.addMark(true, stop, false);
        /*this.obtenerDireccion(stop.latlng);*/
        this.getAddress(stop);
        this.isVisible = true;
        this.isSetValue = true;
      }
    },
    handleSuggestionsPlaces(e) {
      if (e.suggestions.length === 0) {
        return;
      }
    },
    handleChangePlace(val) {
      //console.log(val)
      if (val.latlng) {
        this.form.data = val;
        //this.place = {};
        this.updateLocationToMap(false, val);
      }
    },
    setExtentInMap(addPoint = true, stop, zoom = true) {
      let dgeo = {
        type: "FeatureCollection",
        features: [
          {
            type: "Feature",
            geometry: {
              type: "Point",
              coordinates: [stop.latlng.lng, stop.latlng.lat],
            },
            properties: {
              // "title": "Origen",
              icon: "bus",
            },
          },
        ],
      };

      var coordinates = dgeo.features[0].geometry.coordinates;
      var sw = new mapboxgl.LngLat(
        coordinates[0] - 0.001,
        coordinates[1] - 0.001
      );
      var ne = new mapboxgl.LngLat(
        coordinates[0] + 0.001,
        coordinates[1] + 0.001
      );

      let bounds = coordinates.reduce(function(bounds, coord) {
        return bounds.extend(coord);
      }, new mapboxgl.LngLatBounds(sw, ne));

      mapSimple.fitBounds(bounds, {
        padding: 40,
      });
    },
    addMark(addPoint = true, stop, zoom = true) {
      if (stop.latlng) {
        let dgeo = {
          type: "FeatureCollection",
          features: [
            {
              type: "Feature",
              geometry: {
                type: "Point",
                coordinates: [stop.latlng.lng, stop.latlng.lat],
              },
              properties: {
                // "title": "Origen",
                icon: "bus",
              },
            },
          ],
        };

        if (mapSimple.getLayer("a" + this.keyTripMap)) {
          mapSimple.removeLayer("a" + this.keyTripMap);
        }

        this.keyTripMap++;

        mapSimple.addLayer({
          id: "a" + this.keyTripMap,
          type: "line",
          source: {
            type: "geojson",
            data: dgeo.features[0],
          },
          paint: {
            "line-color": "#054752",
            "line-opacity": 0.75,
            "line-width": 3,
          },
        });

        if (departureMark) {
          departureMark.remove();
        }

        departureMark = new mapboxgl.Marker({ color: "#054752" })
          .setLngLat([stop.latlng.lng, stop.latlng.lat])
          .addTo(mapSimple);

        var coordinates = dgeo.features[0].geometry.coordinates;
        // var sw = new mapboxgl.LngLat(coordinates[0] - 0.001, coordinates[1] - 0.001);
        // var ne = new mapboxgl.LngLat(coordinates[0] + 0.001, coordinates[1] + 0.001);

        mapSimple.flyTo({ center: [coordinates[0], coordinates[1]] });

        // let bounds = coordinates.reduce(function(bounds, coord) {
        //   return bounds.extend(coord);
        // }, new mapboxgl.LngLatBounds(sw, ne));

        // mapSimple.fitBounds(bounds, {
        //   // padding: 40
        // });

        let center = mapSimple.getCenter().wrap();
        console.log(center);
      }
    },
    updateLocationToMap(addPoint = true, stop, zoom = true) {
      // this.setExtentInMap(addPoint, stop, zoom);
    },
    // getTimeZone(coords) {
    //   return new Promise(function(resolve, reject) {
    //     let query = `${URL_TIMEZINEDB}/v2.1/get-time-zone?key=${KEY_TIMEZONEDB}&format=json&by=position&lat=${coords.lat}&lng=${coords.lng}`
    //     let request = unirest.get(query)
    //       .end(function(res) {
    //         if (res.status == 200) {
    //           resolve(res.body)
    //         } else {
    //           reject("No se ha podido obtener timezone")
    //         }

    //       });
    //   });
    // },
    parseCoords(place, addComma = true) {
      // console.log(addComma)
      let latlng = place.latlng;
      return latlng.lat + "," + latlng.lng + (addComma ? ";" : "");
    },
    getAddress(latlng) {
      const actionScope = `loader`;
      const coords = this.parseCoords(latlng, false);
      console.log("coords to sent api mapbox", coords);

      /*const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${coords}.json?types=address&access_token=${MBOX_ACC_TOKEN}`;*/

      /*const url = `https://maps.googleapis.com/maps/api/geocode/json?result_type=street_address&latlng=${coords}&key=EXAMPLE_CREDENTIAL_89E4E0DC_NOT_VALID&`;*/

      const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${coords}&key=EXAMPLE_CREDENTIAL_89E4E0DC_NOT_VALID&`;

      delete axios.defaults.headers.common["Authorization"];

      const vm = this;

      console.log("url", url);

      axios
        .get(url, {})
        .then(function(res) {
          console.log(res);

          const formatAddresAccu = res.data.results[0]["formatted_address"];

          const placeFiltered = res.data.results.filter((result) => {
            return result["formatted_address"] === formatAddresAccu;
          });

          const firstOption = placeFiltered[placeFiltered.length - 1];

          const optionWithRoute = firstOption["address_components"].filter(
            (component) => {
              return component.types[0] === "route";
            }
          );

          const isThereRouteOnFirstOption = optionWithRoute.length > 0;

          const secondOption = res.data.results.filter((result) => {
            const r = result["address_components"].filter((component) => {
              return component["types"][0] === "route";
            });

            return r.length > 0;
          });

          const secondBestOption = { ...firstOption };

          if (secondOption.length > 0  && !isThereRouteOnFirstOption) {
            const routeFromSecodOption = secondOption[0].address_components.filter(
              (el) => {
                return el.types[0] === "route";
              }
            );
            console.log("routeFromSecodOption", routeFromSecodOption)

            secondBestOption.address_components.push(routeFromSecodOption[0]);
          }

          console.log("first", firstOption);
          console.log("second", secondOption[0]);

          /*const fistOptionWithRoute = {*/
          /*...firstOption,*/
          /*address_components: { */
          /*...secondOption[0].address_components,*/
          /*...firstOption .address_components*/
          /*},*/
          /*};*/

          console.log("fistOptionWithRoute", secondBestOption);

          const bestOptionPlace = isThereRouteOnFirstOption
            ? firstOption
            : secondBestOption;
          /*: secondOption[0];*/

          vm.fillInAddress(bestOptionPlace);

          console.log("addres filled", vm.response);

          vm.place = vm.response;

          if (!vm.place.city) {
            vm.resize(vm.heightPhoneInitial);
          }

          vm.$store.dispatch(`${actionScope}/hide`);

          vm.$emit("setPlace", vm.place);

          vm.loading = false;
        })
        .catch(function(error) {
          console.log(error);
        });
    },
    obtenerDireccion(latlng) {
      const actionScope = `loader`;
      var places = algoliasearch.initPlaces(
        PLACES_ALGOLIA_API_ID,
        PLACES_ALGOLIA_TOKEN
      );
      places
        .reverse({
          aroundLatLng: latlng.lat + "," + latlng.lng,
          hitsPerPage: 1,
        })
        .then((result) => {
          if (!this.place.city) {
            this.resize(this.heightPhoneInitial);
          }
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

          this.place.city = nom;
          this.place.administrative = direccion.administrative;
          this.place.country = direccion.country;
          this.place.county = direccion.county;
          this.place.postcode = direccion.postcode;
          // this.place.street = (direccion.isCity && direccion.city == direccion.name) ? 'Centro' : direccion.name;
          this.place.street =
            direccion.city == direccion.name ? "Centro" : direccion.name;
          this.place.name = shortName;
          this.place.latlng = latlng;
          this.place.description = "";
          this.place.label =
            this.place.name +
            ", " +
            this.place.administrative +
            ", " +
            this.place.country;
          this.place.value = this.place.label;
          this.place.type = "street";

          console.log(this.place);

          let defaultTz = {
            abbreviation: "ECT",
            zoneName: "America/Guayaquil",
          };

          this.place.timezone = defaultTz;

          this.$store.dispatch(`${actionScope}/hide`);
          this.$emit("setPlace", this.place);
          this.loading = false;
          //FIXME: se agrega this.next() para saltar este paso automaticamente.
          // this.next()

          // this.getTimeZone(this.place.latlng).then(result => {
          //   let tz = {
          //     abbreviation: result.abbreviation,
          //     zoneName: result.zoneName
          //   }
          //   // console.log(tz)
          //   this.place.timezone = tz;
          //   this.$store.dispatch(`${actionScope}/hide`);
          //   this.$emit("setPlace", this.place)
          //   this.loading = false;

          //   //console.log(result)
          // }).catch(err => {
          //   console.log(err)
          //   this.$store.dispatch(`${actionScope}/hide`);
          //   this.$emit("setPlace", this.place);
          //   this.loading = false;

          // });
        });
    },
  },
};
</script>
<style scoped>
.v-btn--bottom.v-btn--absolute {
  bottom: 20px !important;
}

.theme--dark.v-btn:not(.v-btn--icon):not(.v-btn--flat) {
  margin-bottom: 0px !important;
}

#lateral .v-speed-dial,
#lateral .v-btn--floating {
  position: absolute;
}

#lateral .v-btn--floating {
  margin: 0 0 16px 16px;
}

.ap-dropdown-menu ap-with-places {
  z-index: 10000 !important;
}

.leaflet-bottom,
.leaflet-top {
  z-index: 20 !important;
}

#map {
  height: 100%;
  width: 100%;

  /*position: absolute; top: 0; bottom: 0; width: 100%;    */
}

#MapboxContainer {
  width: 100%;
  height: 100%;
  /*border: 1px solid lightgray;*/
}

/*#Mapbox {position: relative; top:0; bottom:0; width: 100%; height: 510px;}*/

/*.theme--light.v-icon {
  color: rgba(0, 0, 0, .34) ! important;
}
*/
.v-menu__content {
  z-index: 99999 !important;
}

.v-text-field > .v-input__control > .v-input__slot > .v-text-field__slot {
  font-size: 18px !important;
  font-weight: 500 !important;
}

.pac-item {
  height: 50px !important;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1) !important;
  font-size: 20px !important;
  color: #000;
  margin: auto !important;
}

.pac-container {
  background-color: #fff !important;
  position: absolute !important;
  z-index: 1000;
  border-radius: 2px;
  border-top: 1px solid #d9d9d9;
  /*font-family: Arial,sans-serif;*/
  font-size: 20px !important;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  -moz-box-sizing: border-box;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  overflow: hidden;
  margin: auto !important;
}

.iQyrja.kirk-button-secondary {
  background-color: rgb(255, 255, 255);
  color: rgb(0, 175, 245);
  border-color: rgb(221, 221, 221);
}

.preciseAddressMap--map-container .preciseAddressMap--button-suggestions {
  position: absolute;
  top: 16px;
  box-shadow: 0 0 16px rgba(0, 0, 0, 0.24);
}

.preciseAddressMap--map-container .preciseAddressMap--button-suggestions {
  position: absolute;
  top: 16px;
  box-shadow: 0 0 16px rgba(0, 0, 0, 0.24);
}
</style>
