<template>
  <div>
    <v-card class="card-resumen-summary" transition="slide-y-transition">
      <v-card-title primary-title class="py-3">
        <v-layout row wrap>
          <v-flex xs12>
            <div class="textpres--text subheading" v-if="$vuetify.breakpoint.lgAndUp">{{ $t('detail-trip-title')}}</div>
          </v-flex>
          <v-flex xs12>
            <v-flex xs12>
              <h2 class="textpres--text  font-weight-regular mr-3">{{fechaSalidaConvert}} {{horario.departure}} - {{arrivalTime}}</h2>
            </v-flex>
          </v-flex>
          <v-flex xs12>
            <h3 class="textpres--text font-weight-regular">{{horario.lugar_origen.city}} - {{horario.lugar_destino.city}}</h3>
          </v-flex>
          <v-flex xs12 my-1>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 mt-3>
            <v-layout row wrap>
              <v-flex xs4 md3 text-xs-left>
                <img :key="keyAvatar" width="62" height="62" class="avatar--image" :src="horario.company.logo"></img>
              </v-flex>
              <v-flex xs8 md9 text-xs-left>
                <v-layout row wrap>
                  <v-flex xs12 text-xs-left>
                    <span class="textpres--text subheading font-weight-regular">{{horario.company.name}}</span><br />
                    <span class="textpres--text subheading font-weight-regular">{{age}}</span><br />
                    <!--
                    <span class="textpres--text font-weight-bold">Principiante</span><br />
                    -->
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12>
                <v-icon color="textpres3" small>fas fa-star</v-icon><span class="ml-2 textpres3--text">{{horario.company.ranking.total}}/5.0</span>
                <span class="textpres3--text "> - {{horario.company.total_comments}} opiniones</span><br />
              </v-flex>
              <!--               <v-flex xs12>
                <span class="textpres--text font-weight-black">Excelente conductor - 3/3</span><br />
              </v-flex> -->
              <v-flex xs12 mt-1>
                <v-layout row wrap>
                  <v-flex xs12>
                    <v-tooltip bottom max-width="200" :color="smoke.color">
                      <span slot="activator" class="highlighted">
                        <v-icon size="24" :color="smoke.color">{{smoke.icon}}</v-icon>
                      </span>
                      <span>{{smoke.text}}</span>
                    </v-tooltip>
                    <v-tooltip bottom max-width="200" :color="petFriendly.color">
                      <span slot="activator" class="px-1 highlighted">
                        <v-icon size="24" :color="petFriendly.color">{{petFriendly.icon}}</v-icon>
                      </span>
                      <span>{{petFriendly.text}}</span>
                    </v-tooltip>
                    <v-tooltip bottom max-width="200" :color="music.color">
                      <span slot="activator" class="px-1 highlighted">
                        <v-icon size="24" :color="music.color">{{music.icon}}</v-icon>
                      </span>
                      <span>{{music.text}}</span>
                    </v-tooltip>
                    <v-tooltip bottom max-width="200" :color="talk.color">
                      <span slot="activator" class="px-1 highlighted">
                        <v-icon size="24" :color="talk.color">{{talk.icon}}</v-icon>
                      </span>
                      <span>{{talk.text}}</span>
                    </v-tooltip>
                  </v-flex>
                </v-layout>
              </v-flex>
              <v-flex xs12 my-1>
                <v-divider></v-divider>
              </v-flex>
              <v-flex xs12 text-xs-left>
                <v-layout row wrap>
                  <v-flex xs6>
                    <v-icon small :color="horario.company.email.valid == 'valid' ? 'textgreen' : 'textorange'">{{horario.company.email.valid == 'valid' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}}</v-icon>
                    <span :class="horario.company.email.valid == 'valid' ? 'textgreen--text' : 'textpres3--text'">Email</span>
                  </v-flex>                   
                  <v-flex xs6>
                    <v-icon small :color="horario.company.phone.valid == 'valid' ? 'textgreen' : 'textorange'">{{horario.company.phone.valid == 'valid' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}}</v-icon>
                    <span :class="horario.company.phone.valid == 'valid' ? 'textgreen--text' : 'textpres3--text'">Teléfono</span>
                  </v-flex>                  
                  <v-flex xs6>
                    <v-icon small :color="horario.company.idetification_document.valid == 'valid' ? 'textgreen' : 'textorange'">{{horario.company.idetification_document.valid == 'valid' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}}</v-icon>
                    <span :class="horario.company.idetification_document.valid == 'valid' ? 'textgreen--text' : 'textpres3--text'">Doc. identidad</span>
                  </v-flex>
                  <v-flex xs6>
                    <v-icon small :color="horario.company.driving_license.valid == 'valid' ? 'textgreen' : 'textorange'">{{horario.company.driving_license.valid == 'valid' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}}</v-icon>
                    <span :class="horario.company.driving_license.valid == 'valid' ? 'textgreen--text' : 'textpres3--text'">Lic. de conducir</span>
                  </v-flex>
                </v-layout>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </v-card-title>
    </v-card>
  </div>
</template>
<script>
import moment from 'moment'
import { URLWEB, TOKEN_BCF, HTTP } from '../../app.config';
import * as _ from 'underscore';
require('../../../static/css/style.css');

export default {
  components: {

  },
  props: ['horario', 'passangers', 'currency', 'method', 'modal'],
  data() {
    return {
      settings: null,
      lenguaje: 'es',
      url: 'https://tururuta.com/upload/',
      fee: 0,
      FEED_BCF: 0,
      IVA: 0,
      smoke: { icon: '', color: '', text: '' },
      petFriendly: { icon: '', color: '', text: '' },
      music: { icon: '', color: '', text: '' },
      talk: { icon: '', color: '', text: '' },
      keyAvatar: 0,
      feesMethod: null,
      valorTotal: 0,
      allValues: {},
      listPrices: [],
      age: '0',
      textTypesPassanger: '',
      typesPassenger: [{
        value: 'adult',
        label: this.$t('adult'),
        labelp: this.$t('adultes')
      }, {
        value: 'child',
        label: 'Niño',
        labelp: 'Niños'
      }, {
        value: 'senior',
        label: 'Tercera edad',
        labelp: 'Tercera edad'
      }, {
        value: 'special',
        label: 'Discapacitado',
        labelp: 'Discapacitados'
      }],
    }
  },
  watch: {

  },
  computed: {
    arrivalTime() {
      return this.horario.arrival_time ? this.horario.arrival_time.substring(0, 5) : '';
    },
    fechaSalidaConvert: function() {
      return moment(this.horario.shortdate, 'YYYY-MM-DD').format('ddd D MMM');
    }
  },
  methods: {
    setPrefereces() {
      this.smoke.icon = this.horario.company.preferences.smoke == 'no' ? 'fas fa-smoking-ban' : 'fas fa-smoking';
      this.smoke.color = this.horario.company.preferences.smoke == 'no' ? 'textpres3' : this.horario.company.preferences.smoke == 'sometimes' ? 'textyellow' : 'textgreen';
      this.smoke.text = this.horario.company.preferences.smoke == 'no' ? 'Por favor, no fumar en el auto' : this.horario.company.preferences.smoke == 'sometimes' ? 'Puedo hacer paradas para fumar' : 'No hay problema con fumar';

      this.petFriendly.icon = this.horario.company.preferences.pet_friendly == 'no' ? 'fas fa-paw' : 'fas fa-paw';
      this.petFriendly.color = this.horario.company.preferences.pet_friendly == 'no' ? 'textpres3' : this.horario.company.preferences.pet_friendly == 'sometimes' ? 'textyellow' : 'textgreen';
      this.petFriendly.text = this.horario.company.preferences.pet_friendly == 'no' ? 'Lo siento, prefiero no viajar con mascotas' : this.horario.company.preferences.pet_friendly == 'sometimes' ? 'Depende de la mascota' : 'Amo las mascotas';

      this.music.icon = this.horario.company.preferences.music == 'no' ? 'fas fa-music' : 'fas fa-music';
      this.music.color = this.horario.company.preferences.music == 'no' ? 'textpres3' : this.horario.company.preferences.music == 'sometimes' ? 'textyellow' : 'textgreen';
      this.music.text = this.horario.company.preferences.music == 'no' ? 'Prefiero el silencio' : this.horario.company.preferences.music == 'sometimes' ? 'Escucho música dependiendo del día' : 'Con música a todas partes';

      this.talk.icon = this.horario.company.preferences.talk == 'no' ? 'fas fa-comments' : 'fas fa-comments';
      this.talk.color = this.horario.company.preferences.talk == 'no' ? 'textpres3' : this.horario.company.preferences.talk == 'sometimes' ? 'textyellow' : 'textgreen';
      this.talk.text = this.horario.company.preferences.talk == 'no' ? 'No soy de los que hablan mucho' : this.horario.company.preferences.talk == 'sometimes' ? 'Hablo cuando me interesa el tema' : 'Me encanta hablar de cualquier tema';


    },

  },
  mounted() {
    // console.log("sdsds")
    // console.log(this.horario)
    let urlweb = URLWEB + 'upload/'
    this.age = this.horario.company ? moment().diff(moment(this.horario.company.birthday, "DD-MM-YYYY"), 'years') + ' años' : 0;
    this.horario.company.logo = this.horario.company.logo ==  urlweb ? ( urlweb + 'company_default.svg' ) : this.horario.company.logo;
    this.keyAvatar++
    this.setPrefereces();

    // console.log(this.horario.logo)

  },
  created() {
    // this.loadSettings();
    moment.locale(this.lenguaje);
  }
};

</script>
<style>
.avatar--image {
  object-fit: cover;
  border-radius: 50%;
}

.card-resumen-summary {
  border-radius: 12px ! important;
  /*padding-bottom: 5px ! important;*/
  color: #3a416f ! important;
}

.card-resumen-summary-inside {
  background-color: #fff ! important;
  border-radius: 12px ! important;
  margin-left: 20px ! important;
  margin-right: 20px ! important;
  padding: 10px ! important;
  margin-bottom: 20px ! important;
}

.negrita {
  font-weight: bold ! important;
  ;
}

</style>
