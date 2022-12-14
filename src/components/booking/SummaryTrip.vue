<template>
  <div>
    <v-card class="card-resumen-summary" transition="slide-y-transition">
      <v-card-title primary-title class="py-3">
        <v-layout row wrap>
          <v-flex xs12>
            <div
              class="textpres--text subheading"
              v-if="$vuetify.breakpoint.lgAndUp"
            >
              {{ $t("detail-trip-title") }}
            </div>
          </v-flex>
          <v-flex xs12>
            <v-flex xs12>
              <h2 class="textpres--text  font-weight-regular mr-3">
                {{ horario.departureDate}} {{ horario.departure }} -
                {{ arrivalTime }}
              </h2>
            </v-flex>
          </v-flex>
          <v-flex xs12>
            <h3 class="textpres--text font-weight-regular">
              {{ horario.lugar_origen.city }} - {{ horario.lugar_destino.city }}
            </h3>
          </v-flex>
          <v-flex xs12 my-1>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 mt-3>
            <v-layout row wrap>
              <v-flex xs4 md3 text-xs-left>
                <img
                  :key="keyAvatar"
                  width="62"
                  height="62"
                  class="avatar--image"
                  :src="horario.company.logo"
                />
              </v-flex>
              <v-flex xs8 md9 text-xs-left>
                <v-layout row wrap>
                  <v-flex xs12 text-xs-left>
                    <span
                      class="textpres--text subheading font-weight-regular"
                      >{{ horario.company.name }}</span
                    ><br />
                    <span
                      class="textpres--text subheading font-weight-regular"
                      >{{ horario.company.birthday }}</span
                    ><br />
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12>
                <v-icon color="textpres3" small>fas fa-star</v-icon
                ><span class="ml-2 textpres3--text"
                  >{{ horario.company.ranking.total }}/5.0</span
                >
                <span class="textpres3--text ">
                  - {{ horario.company.total_comments }} opiniones</span
                ><br />
              </v-flex>
              <PreferencesCompress :preferences="horario.company.preferences" />
              <v-flex xs12 my-1>
                <v-divider></v-divider>
              </v-flex>
              <CertificationsCompress
                :certifications="horario.company.certifications"
              />
            </v-layout>
          </v-flex>
        </v-layout>
      </v-card-title>
    </v-card>
  </div>
</template>
<script>
import PreferencesCompress from "../profile/PreferencesCompress";
import CertificationsCompress from "../profile/CertificationsCompress";

export default {
  components: {
    PreferencesCompress,
    CertificationsCompress,
  },
  props: ["horario", "passangers", "currency", "method", "modal"],
  data() {
    return {
      keyAvatar: 0,
    };
  },
  watch: {},
  computed: {
    arrivalTime() {
      return this.horario.arrival_time
        ? this.horario.arrival_time.substring(0, 5)
        : "";
    },
  },
  methods: {},
  mounted() {
    this.keyAvatar++;
  },
  created() {},
};
</script>
<style>
.avatar--image {
  object-fit: cover;
  border-radius: 50%;
}

.card-resumen-summary {
  border-radius: 12px !important;
  color: #3a416f !important;
}

.card-resumen-summary-inside {
  background-color: #fff !important;
  border-radius: 12px !important;
  margin-left: 20px !important;
  margin-right: 20px !important;
  padding: 10px !important;
  margin-bottom: 20px !important;
}

.negrita {
  font-weight: bold !important;
}
</style>
