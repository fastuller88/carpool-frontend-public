<template>
  <div id="searchPlace">
    <input type="search" 
           ref="searchPlaceInput"
           class="ap-input" 
           v-bind:value="value" 
           @input="updateValue($event.target.value)"
           placeholder="P. Ej. Cuenca"  
           id="autocomplete" />
  </div>
</template>
<script>
require("../../../static/css/style.css");
import * as _ from 'underscore';

export default {
  name: "search-place",
  props: {
    value: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      autocomplete: undefined,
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
  filters: {},
  computed: {},
  watch: {},
  created() {},
  mounted() {
    document.getElementById("autocomplete").focus();
    /*console.log("este ed", this.content);*/
    this.autocomplete = new google.maps.places.Autocomplete(
      document.getElementById("autocomplete"),
      {
        language: "es",
        /*types: ["locality", "sublocality", "street_address"],*/
        fields: ["address_components", "geometry", "name"],
        componentRestrictions: { country: ["ec"] },
      }
    );
    this.autocomplete.addListener("place_changed", this.onPlaceChanged);
  },
  methods: {
    updateValue(value) {
      this.$emit("input", value);
    },
    onPlaceChanged() {
      const place = this.autocomplete.getPlace();
      if (!place.geometry) {
        document.getElementById("autocomplete").placeholder =
          "Ingrese el lugar";
      } else {
        this.fillInAddress(place);
        this.$emit("change", this.response);
        this.updateValue(this.response.name);
      }
    },
    fillInAddress(place) {
      console.log(place);
      this.response.latlng.lat = place.geometry.location.lat();
      this.response.latlng.lng = place.geometry.location.lng();
      this.response.type = "street";
      this.response.timezone.abbreviation = "ECT";
      this.response.name = place.name;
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

      this.response.city = this.city !== undefined ? this.city : this.response.name;

      this.response.street =
        this.response.city === this.response.name
          ? "Puerta"
          : this.response.name;

      this.response.value = `${this.response.street}, ${address1}`;

      console.log("object place", this.response);
    },
  },
};
</script>
<style>
.pac-container {
  width: 100%;
  background: #ffffff;
  box-shadow: none !important;
  margin-top: 10px;
  overflow: hidden;
  /*padding-left: 15px;*/
  /*padding-right: 15px;*/
}

.ap-input:hover {
  border: 1px solid #fff !important;
}

.ap-input {
  border: 1px solid #fff !important;
  border-radius: 16px !important;
  /*background-color: #f1f2f6 ! important;*/
  background-color: rgb(237, 237, 237) !important;
  height: 64px !important;
  color: rgb(5, 71, 82) !important;
  font-weight: 400px !important;
  width: 100% ;
}

.pac-icon {
  /*margin-right: 0px;*/
  height: 0px;
  width: 0px;
  color: rgb(112, 140, 145) !important;
}

.pac-icon svg {
  height: 0px;
  width: 0px;
  fill: rgb(112, 140, 145) !important;
}

/*.pac-matched {*/
/*color: rgb(112, 140, 145) !important;*/
/*}*/

.ap-footer {
  opacity: 0;
  height: 0px !important;
  width: 0px;
}

.pac-item {
  padding-right: 30px !important;
  color: rgb(5, 71, 82) !important;
  font-weight: 400 !important;
  font-size: 15px !important;
  height: 48px;
  line-height: 48px;
  font-family: "Poppins", sans-serif !important;
}

.pac-item-query {
  color: rgb(5, 71, 82) !important;
  font-size: 15px !important;
  height: 48px;
  line-height: 48px;
  font-family: "Poppins", sans-serif !important;
}
.pac-matched {
  color: rgb(5, 71, 82) !important;
  font-size: 15px !important;
  height: 48px;
  line-height: 48px;
  font-family: "Poppins", sans-serif !important;
}

.pac-item ::after {
  height: 48px;
  line-height: 48px;
  align-items: center;
  align-content: center;
  /*content: "" !important;*/
  color: rgb(112, 140, 145) !important;
  /*margin-right: 20px  !important;*/
  position: absolute;
  right: 0;
  font-size: 32px;
  z-index: 2;
  padding-right: 30px !important;

  /*content: url("data:image/svg+xml,%3Csvg viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg' width='24' height='24' aria-hidden='true'%3E%3Cpolyline fill='none' stroke='%23708C91' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' stroke-miterlimit='10' points='9 18 15 12 9 6'%3E%3C/polyline%3E%3C/svg%3E") !important;*/
}
</style>
