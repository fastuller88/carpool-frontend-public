<template>
  <div id='MapboxContainer'>
    <div id='map'></div>
  </div>
</template>
<script>
require("../../../../../static/css/style.css");
import {
  HTTP,
  MBOX_ACC_TOKEN,
  PLACES_ALGOLIA_TOKEN,
  PLACES_ALGOLIA_API_ID,
  URL_TIMEZINEDB,
  KEY_TIMEZONEDB
} from "../../../../app.config";
import store from "../../../../store";
import { _ } from "underscore";
// import Places from "vue-places";
import axios from 'axios';
// var unirest = require('unirest');

const mapboxgl = require('mapbox-gl/dist/mapbox-gl.js')
var departureMark = null
var arrivalMark = null

var mapSimple
var myLayer

export default {
  props: {
    mark: { default: '0', type: String },
    stops: { default: [], type: Array },
    who: { default: 'view', type: String },
  },
  components: {
    // Places,
  },
  data() {
    return {
      isSetValue: false,
      loading: false,
      lnglat: [],
      styleSearch: {
        "height": '100px',
        "width": '100%'
      },
      address: '',
      keyTripMap: 100,
      dialog: false,
      isEdit: false,
      place: {},
      form: {
        label: null,
        data: {}
      },
      totalName: "",
    };
  },
  watch: {

  },
  computed: {

  },
  mounted() {

    let route = JSON.parse(localStorage.getItem('route'));
    let altura = 55;
    let vm = this;

    this.createMap()
    // console.log(altura)

    var mapCanvas = document.getElementsByClassName('mapboxgl-canvas')[0];
    var mapDiv = document.getElementById('map');
    var breakButton = document.getElementById('resizeDiv');
    var fixButton = document.getElementById('resizeMap');
    mapDiv.style.height = this.styleSearch["height"] = window.innerHeight - altura + 'px';
    mapCanvas.style.height = this.styleSearch["height"] = window.innerHeight - altura + 'px';
    // }
    mapDiv.style.width = '100%'
    mapCanvas.style.width = '100%'
    mapSimple.resize();

    mapSimple.addControl(new mapboxgl.NavigationControl());

    // mapSimple.on("click", e => this.changeMarker(e));

    mapSimple.on('style.load', function() {
      vm.setIsLoading();
      vm.getRouteFromMapbox();
    });

    // mapSimple.resize();

  },
  created() {


  },
  methods: {
    parseCoords(place, addComma = true) {
      // console.log(addComma)
      let latlng = place.latlng
      return latlng.lng + ',' + latlng.lat + (addComma ? ';' : '');
    },
    getCoordFromPlaces(places) {
      let coordsText = ''

      _.each(places, (place, index) => {
        let addComma = index == places.length - 1 ? false : true;
        coordsText += this.parseCoords(place, addComma)
      })


      return coordsText

    },
    getRouteFromMapbox() {
      let coords = this.getCoordFromPlaces(this.stops)
      // console.log("coord")
      // console.log(coords)
      // console.log("generate route map")
      let petition = 'https://api.mapbox.com/directions/v5/mapbox/driving/' + coords + '?overview=full&geometries=geojson&access_token=' + MBOX_ACC_TOKEN;

      let vm = this;
      axios.get(petition)
        .then(function(res) {
          // console.log(res);
          vm.addRouteToMap(res.data.routes[0].geometry, vm.stops[0]);

        })
        .catch(function(error) {
          console.log(error);
        });

    },
    next() {
      this.$emit("next")
    },
    setIsLoading() {
      // this.$emit("mapIsLoadig", true)
    },
    resize() {
      try {
        // console.log('resize')
        var mapCanvas = document.getElementsByClassName('mapboxgl-canvas')[0];
        var mapDiv = document.getElementById('map')
        mapDiv.style.height = this.styleSearch["height"] = window.innerHeight - 100 + 'px';
        mapCanvas.style.height = this.styleSearch["height"] = window.innerHeight - 100 + 'px';
        mapSimple.resize();
      } catch (err) {
        console.log(err)
      }
    },

    getAddressData: function(addressData, placeResultData, id) {
      this.address = addressData;
      // console.log(this.address)
    },
    createMap() {
      let vm = this;
      // console.log('coors create map')
      // console.log(this.lnglat)
      let center = this.stops[this.mark];
      center = [center.latlng.lng, center.latlng.lat]
      mapboxgl.accessToken = MBOX_ACC_TOKEN
      mapSimple = new mapboxgl.Map({
        container: 'map',
        style: 'mapbox://styles/mapbox/streets-v11',
        center: center,
        zoom: 15,
        // pitch: 0,
        // minZoom: 2,
        // maxZoom: 20,
        attributionControl: false
      })


      // mapSimple.addControl(
      //   new MapboxDirections({
      //     accessToken: mapboxgl.accessToken
      //   }),
      //   'top-left'
      // );



    },
    // changeMarker(e) {
    //   // this.resize();
    //   this.loading = true;
    //   if (e.lngLat) {
    //     // console.log(e);
    //     let stop = {
    //       latlng: {
    //         lng: e.lngLat.lng,
    //         lat: e.lngLat.lat
    //       }
    //     }
    //     this.addMark(true, stop, false);
    //     this.obtenerDireccion(stop.latlng);
    //     this.isVisible = true;
    //     this.isSetValue = true;
    //   }

    // },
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
        "type": "FeatureCollection",
        "features": [{
          "type": "Feature",
          "geometry": {
            "type": "Point",
            "coordinates": [stop.latlng.lng, stop.latlng.lat]
          },
          "properties": {
            // "title": "Origen",
            "icon": "bus",
          }
        }]
      }

      var coordinates = dgeo.features[0].geometry.coordinates;
      var sw = new mapboxgl.LngLat(coordinates[0] - 0.001, coordinates[1] - 0.001);
      var ne = new mapboxgl.LngLat(coordinates[0] + 0.001, coordinates[1] + 0.001);


      let bounds = coordinates.reduce(function(bounds, coord) {
        return bounds.extend(coord);
      }, new mapboxgl.LngLatBounds(sw, ne));


      mapSimple.fitBounds(bounds, {
        padding: 40
      });

    },

    addRouteToMap(geomRoute, zoom = true) {
      _.each(this.stops, (st, index) => {
        // console.log(index)
        new mapboxgl.Marker({ "color": "#054752" })
          .setLngLat([st.latlng.lng, st.latlng.lat])
          .addTo(mapSimple);

        // mapSimple.addLayer({
        //   'id': 'points' + index,
        //   'type': 'circle',
        //   'source': {
        //     'type': 'geojson',
        //     'data': { 'type': 'Point', 'coordinates': [st.latlng.lng, st.latlng.lat] }
        //   },
        //   'paint': {
        //     'circle-radius': 10,
        //     'circle-border': 11,
        //     'circle-color': '#054752',
        //     'circle-border-color': '#fff'
        //   },
        //   'properties': {
        //     'title': 'Mapbox',
        //     'description': 'Washington, D.C.'
        //   }
        // });

      });

      mapSimple.addLayer({
        'id': "route" + this.keyTripMap,
        'type': 'line',
        'source': {
          'type': 'geojson',
          'data': geomRoute
        },
        "layout": {
          "line-join": "round",
          "line-cap": "round"
        },
        "paint": {
          "line-color": "#054752",
          "line-width": 7,
          "line-opacity": 1
        }
      });

      this.keyTripMap++

      let stop = this.stops[this.mark];
      var coordinates = [stop.latlng.lng, stop.latlng.lat];
      // var sw = new mapboxgl.LngLat(coordinates[0] - 0.001, coordinates[1] - 0.001);
      // var ne = new mapboxgl.LngLat(coordinates[0] + 0.001, coordinates[1] + 0.001);


      mapSimple.flyTo({ center: [coordinates[0], coordinates[1]] });


      // let bounds = coordinates.reduce(function(bounds, coord) {
      //   return bounds.extend(coord);
      // }, new mapboxgl.LngLatBounds(sw, ne));


      // mapSimple.fitBounds(bounds, {
      //   // padding: 40
      // });

      let center = mapSimple.getCenter().wrap()
      // console.log(center)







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
    obtenerDireccion(latlng) {
      L.Control.Geocoder.nominatim().reverse(
        L.latLng(latlng.lat, latlng.lng),
        18,
        street => {
          var direccion = street[0].properties;
          // console.log(street[0].properties.address);
          //var calle = direccion.road;

          let name =
            direccion.address.county +
            ", " +
            direccion.address.state +
            ", " +
            direccion.address.country;

          this.totalName = direccion.address.road ?
            direccion.address.road + ", " + name :
            name;





          let oriPlace = this.place;

          let address = direccion.address;
          let nom = '';
          if (_.has(address, "city")) nom = address.city
          else if (_.has(address, "town")) nom = address.town
          else if (_.has(address, "village")) nom = address.village
          else if (_.has(address, "county")) nom = address.county


          let shortName = direccion.address.road + ', ' + nom

          this.place.city = nom;
          this.place.administrative = direccion.address.state;
          this.place.country = direccion.address.country;
          this.place.county = direccion.address.county;
          this.place.postcode = direccion.address.postcode;
          this.place.street = direccion.address.road;
          // this.place.name = shortName;
          this.place.name = nom;
          this.place.latlng = latlng;
          this.place.description = oriPlace.description;
          this.place.label =
            this.place.name +
            ", " +
            this.place.administrative +
            ", " +
            this.place.country;
          this.place.value = this.place.label;


          this.getTimeZone(this.place.latlng).then(result => {
            let tz = {
              abbreviation: result.abbreviation,
              zoneName: result.zoneName
            }
            this.place.timezone = tz;
            this.$emit("setPlace", this.place)
            this.loading = false;

            //console.log(result)
          }).catch(err => {
            console.log(err)

          });





          //this.form.label = datos.value;
        }
      );
    }
  }
};

</script>
<style>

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

.pac-item {
  height: 50px ! important;
  border-bottom: 1px solid rgba(0, 0, 0, .1) ! important;
  font-size: 20px ! important;
  color: #000;
  margin: auto ! important;
}

.pac-container {
  background-color: #fff ! important;
  position: absolute !important;
  z-index: 1000;
  border-radius: 2px;
  border-top: 1px solid #d9d9d9;
  /*font-family: Arial,sans-serif;*/
  font-size: 20px ! important;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
  -moz-box-sizing: border-box;
  -webkit-box-sizing: border-box;
  box-sizing: border-box;
  overflow: hidden;
  margin: auto ! important;

}

.mapboxgl-popup {
  max-width: 400px;
  font: 12px/20px 'Helvetica Neue', Arial, Helvetica, sans-serif;
}

</style>
