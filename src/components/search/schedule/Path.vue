<template>
  <div id="ruta">
    <v-layout row wrap align-content-center justify-center mx-5>
      <v-flex xs12 d-flex text-xs-left>
        <div class="texto-segmento subheading" v-for="(route, index) in journey" v-show="route.pair[1] != undefined || index > journey.length-2">
          <span>{{route.pair[0].county}}</span><br />
          <span v-if="route.pair[0].city!= route.pair[0].name" class="caption gris--text">{{route.pair[0].name}}</span>
          <span v-else class="caption gris--text">Ciudad</span>
          <br />
          <div v-if="index > 0 && index < journey.length - 1">
            <v-icon small>timelapse</v-icon>
            <span v-if="index > 0 && index < journey.length - 1" class="gris--text subheading">{{journey[index-1].tiempo_espera}} min</span>
          </div>
        </div>
      </v-flex>
      <v-flex xs10>
        <div>
          <ul>
            <li v-for="(route, index) in journey" v-show="route.pair[1] != undefined || index == journey.length-1"></li>
          </ul>
        </div>
      </v-flex>
      <v-flex xs10 d-flex>
        <div class="texto-segmento-abajo" v-for="(route, index) in journey" v-show="route.pair[1] != undefined">
          <v-icon small>directions_bus</v-icon><br />
          <span class="subheading" v-show="route.pair[1] != undefined">{{route.duracion}} h</span><br />
          <!-- <span class="subheading green--text" v-show="route.pair[1] != undefined">$ {{route.precio}}</span> -->
        </div>
      </v-flex>
    </v-layout>
  </div>
</template>
<script scoped>
export default {
  components: {},
  props: ["journey"],
  data() {
    return {

    }
  },
  mounted() {}
};

</script>
<style scoped>
/*	.segmento{
		display: inline-block;
		border: solid 2px #2a84b7;
		background-color: #2a84b7;
		width: 4em;
		text-align: center;
	}
	.segmento::before{
		content: "";
		position: absolute;
		left: 5px;
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background-color: #f7a600;
		border-color: #f7a600;
		text-align: center;
	}
	.segmento::after{
		content: "";
		position: absolute;
		width: 12px;
		height: 12px;
		border-radius: 50%;
		background-color: #f7a600;
		border-color: #f7a600;
		right: -5px;
		text-align: center;
	}	*/

.texto-segmento {
  font-size: 14px;
  color: #666666;
  text-align: center;
  justify-content: space-between;
  align-items: center;
}

.texto-segmento-abajo {
  font-size: 13px;
  color: #666666;
  text-align: center;
  justify-content: space-between;
  align-items: center;
}

ul {
  align-content: center;
  align-items: center;
  display: flex;
  justify-content: space-around;
}

li {
  background: #666666;
  color: white;
  content: '';
  display: flex;
  flex-grow: 1;
  height: .13em;
  line-height: 1em;
  margin: 0;
  position: relative;
  text-align: right;
  z-index: 1;
  justify-content: space-around;
  width: 400px
}

li::before {
  color: white;
  background: #5151c9;
  border-radius: 50%;
  content: "";
  height: 1em;
  left: -1em;
  line-height: 2em;
  position: absolute;
  text-align: center;
  top: -.46em;
  width: 1em;

}

li.active {
  background-color: lightblue;
}

li.active~li {
  background-color: lightblue;
}

li.active~li::before {
  background-color: lightblue;
}

li:last-child {
  flex-basis: 0;
  flex-grow: 0;
  flex-shrink: 1;
  /* Shorthand: flex: 0 1 0; */
}

ul.bigger {
  font-size: 1.3em;
}

ul.highlight-active li.active::before {
  font-size: 1.6em;
  background: maroon;
}

ul.roman li::before {
  content: counter(stepCount, upper-roman);
}

ul.triangle li::before {
  width: 0;
  height: 0;
  border-radius: 0;
  border-left: 1em solid white;
  border-right: 1em solid white;
  border-bottom: .8em solid dodgerblue;
  content: '';
  top: -.65em;
}

ul.triangle li:first-child::before {
  left: 0;
}

ul.triangle li.active~li::before {
  border-bottom-color: lightblue;
}

</style>
