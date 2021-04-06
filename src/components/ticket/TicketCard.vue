<template>
  <div id="horarios" style="width:100%" ref="content">
    <v-layout column>
      <v-flex xs12 my-2 px-4>
        <v-divider></v-divider>
      </v-flex>
      <v-flex xs12>
        <v-card class="white px-2 pb-2 radius-12" flat>
          <v-card-title>
            <v-layout row wrap>
              <v-flex xs12>
                <h3 class="textpres3--text font-weight-regular text-uppercase">
                  <v-icon color="textpres3">fas fa-ticket-alt</v-icon> {{ticket.code_ticket}}
                </h3>
              </v-flex>
              <v-flex xs6>
                <h3 class="textpres3--text font-weight-regular">{{ticket.passanger_name}}</h3>
                <h3 class="textpres3--text font-weight-regular">{{ticket.passanger_identity_number}}</h3>
              </v-flex>
              <v-flex xs6 text-xs-right>
                <v-btn small @click="getTicket" dark fab color="primary">
                  <v-icon>fas fa-arrow-alt-circle-down</v-icon>
                </v-btn>
              </v-flex>
            </v-layout>
          </v-card-title>
        </v-card>
      </v-flex>
    </v-layout>
  </div>
</template>
<script>
import Vue from 'vue'
import axios from 'axios';
import { URLWEB } from '../../app.config';
import jsPDF from 'jspdf';
import moment from 'moment'

export default {
  components: {

  },
  props: ['ticket'],
  data() {
    return {
      show: false,
      url: "../../upload/",
      currency: '$',
    }
  },
  methods: {
    toDataUrl(url, callback) {
      var xhr = new XMLHttpRequest();
      xhr.onload = function() {
        var reader = new FileReader();
        reader.onloadend = function() {
          callback(reader.result);
        }
        reader.readAsDataURL(xhr.response);
      };
      xhr.open('GET', url);
      xhr.responseType = 'blob';
      xhr.send();
    },

    getTicket() {
      let ticket = this.ticket;
      const seat = String(this.ticket.pasasnger_seat_number);
      const code = String(this.ticket.code_ticket);
      const departure = String(this.ticket.company_affiliate.tour.time_departure);
      const unity = String(this.ticket.company_affiliate.tour.transport.number);
      const name = String(this.ticket.passanger_name);
      // const identity = String(this.ticket.passanger_identity_type + ' ' + this.ticket.passanger_identity_number);
      const identity = String(this.ticket.passanger_identity_number);
      const from = String(this.ticket.company_affiliate.tour.track.departure.county);
      const to = String(this.ticket.company_affiliate.tour.track.arrival.county);
      const company = String(this.ticket.company_affiliate.name) + '/' + String(ticket.company_affiliate.tour.company.phone.number);
      const date = String(moment(this.ticket.company_affiliate.tour.date_departure, "YYYY-MM-DD").format("DMMM"));
      let urlLogo = String(this.ticket.company_affiliate.url_logo || 'company_default.svg');
      urlLogo = urlLogo.replace('.svg', '.jpg')
      // alert(urlLogo)
      // urlLogo = URLWEB+'/upload/'+urlLogo;

      // alert(urlLogo)

      const detail = String(this.ticket.company_affiliate.tour.track.departure.street) + ' - ' + String(this.ticket.company_affiliate.tour.track.arrival.street)





      console.log(ticket)
      let logo_url = this.ticket.company_affiliate.url_logo;
      let options = {
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
        putOnlyUsedFonts: true
      };
      let doc = new jsPDF(options)
      ////////////CABECERA/////////////
      // doc.setTextColor(255, 0, 0);
      doc.setFont("courier");
      doc.setFontSize(10)
      doc.text('www.vayallevando.com', 9, 69, null, 90);
      doc.setFontSize(14)
      doc.setFontStyle("bold");
      doc.setFillColor(238, 238, 238);
      // doc.text(15, 25, 'BOLETO/ BOARDING PASS');
      doc.text(15, 25, 'RESERVA');
      ///////////pimera fila ////////////////;
      doc.setFontSize(11)
      doc.setFontStyle("normal");
      // doc.text(15, 35, 'FECHA/ DATE');
      doc.text(15, 35, 'FECHA');
      // doc.text(70, 35, 'SALIDA/ DEPARTURE');
      doc.text(70, 35, 'SALIDA');
      // doc.text(120, 35, 'UNIDAD/ TRANSPORT');
      // doc.text(170, 35, 'ASIENTO/ SEAT');



      doc.setFontSize(25)
      doc.setFontStyle("bold");
      doc.text(15, 44, date);
      doc.text(70, 44, departure);
      // doc.text(120, 44, unity);
      // doc.text(170, 44, seat);

      doc.setFontSize(10)
      doc.setFontStyle("normal");
      doc.text(120, 55, 'IDENT./ ID');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(120, 59, identity);


      doc.setFontSize(10)
      doc.setFontStyle("normal");
      // doc.text(120, 64, 'NOMBRE/ NAME');
      doc.text(120, 64, 'NOMBRE');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(120, 68, name);

      doc.setFontSize(10)
      doc.setFontStyle("normal");
      // doc.text(120, 73, 'BOLETO/ TICKET');
      doc.text(120, 73, 'RESERVA');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(120, 77, code);


      doc.setFontSize(10)
      doc.setFontStyle("normal");
      // doc.text(15, 55, 'ORIGEN/ FROM');
      doc.text(15, 55, 'ORIGEN');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(15, 59, from);

      doc.setFontSize(10)
      doc.setFontStyle("normal");
      // doc.text(70, 55, 'DESTINO/ TO');
      doc.text(70, 55, 'DESTINO');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(70, 59, to);


      doc.setFontSize(10)
      doc.setFontStyle("normal");
      // doc.text(15, 64, 'OPERADO POR/ OPERATED BY');
      doc.text(15, 64, 'CONDUCTOR/TELEFONO');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(15, 68, company);

      doc.setFontSize(10)
      doc.setFontStyle("normal");
      // doc.text(15, 75, 'DETALLES SALIDA/ DEPARTURE DETAILS');
      doc.text(15, 75, 'DETALLES SALIDA');
      doc.setFontSize(11)
      doc.setFontStyle("bold");
      doc.text(15, 79, detail);

      // this.toDataUrl(urlLogo, function(myBase64) {
      //   console.log(myBase64);
      // })

      // var can = document.getElementById("imgCanvas");
      // var img = document.getElementById("imageid");
      // var ctx = can.getContext("2d");
      // ctx.drawImage(img, 10, 10);
      // var encodedBase = can.toDataURL();



      // var img = new Image();
      // img.src = urlLogo;
      // doc.addImage(img, 'JPEG', 120, 30, 0, 16)


      doc.save(ticket.code_ticket)
      // doc.output()

    },
    getTimeArrived(val) {
      return val ? val.substring(0, 5) : ''
    },

  },
  mounted() {
    console.log(this.company)

  },
};

</script>
<style scoped>
.texto-opaco {
  color: rgba(0, 0, 0, .54) ! important
}

.card-resultado {
  border-style: solid ! important;
  border-width: 1px ! important;
  border-color: rgba(0, 0, 0, .2) ! important;
  border-radius: 10px ! important;
  margin-top: 3px ! important;
}

.caja-hora {
  width: 200px;
}

.caja-nombres-ciudad {
  width: 188px;
}

.negrita {
  font-weight: bold;
}

a {
  text-decoration: none
}

.duration {
  color: #a1a9c3;
  font-size: 14px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  text-align: center;
  width: 100%;
}

.separator-duration {
  background-color: #a1a9c3;
  -webkit-box-flex: 2;
  -ms-flex-positive: 2;
  flex-grow: 2;
  height: 1px;
  margin: auto 4px;
  border-radius: 1px;
  opacity: .45;
}

.avatar--image {
  object-fit: cover;
  border-radius: 50%;
}

</style>
