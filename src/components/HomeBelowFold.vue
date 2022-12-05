<template>
  <div>
    <section class="steps">
      <v-layout row wrap class="space-top-info">
        <div class="container-lg">
          <v-container fill-height>
            <v-layout row wrap full-width justify-center>
              <v-flex xs12 class="text-xs-center">
                <!--
                <h1 class="secondary--text font-weight-black">¿Cómo funciona {{APP_NAME}}?</h1><br />
                -->
                <h1 class="secondary--text font-weight-black">
                  Un viaje donde todos ganan
                </h1>
                <br />
                <!--
                <span class="headline spa secondary--text font-weight-regular">Un viaje donde todos ganan</span><br />
                -->
              </v-flex>
            </v-layout>
          </v-container>
        </div>
      </v-layout>
    </section>
    <section>
      <div class="container-sm">
        <v-container fill-height>
          <v-layout row wrap full-width justify-center>
            <v-flex xs12 class="text-xs-left">
              <blockquote
                class="line-height-42 blockquote mx-0 textpres2--text
              px-0 mb-5 container-sm"
              >
                <strong>Todos nos movemos de un sitio a otro.</strong>
                <br />
                <br />
                Algunos más seguido, otros con menos frecuencia,
                <br />
                Pero, en la necesidad principal, no hay diferencia.

                <br />
                <br />
                Y cuando de largas distancias se trata, siempre necesitamos de
                un vehículo.
                <br />
                Unos buscan un carro con asientos libres.
                <br />
                Otros viajan pensando que podrían llevar a personas en su coche.
                <br />
                <br />

                <strong>Nos descubriste.</strong>
                <br />
                <br />
                Tenemos un camino para esas dos necesidades.
                <br />
                Nuestra plataforma se encarga de conectar viajes de larga
                distancia.
                <br />
                Hacemos que esas dos flechas den en el mismo centro.
                <br />

                <br />
                ¿Cuáles flechas?

                <br />
                <br />
                Asientos y carros.

                <br />
                <br />
                Carros y asientos.
                <br />
                <br />
                Es lo que hacemos
                <br />
                <br />
                Conectamos personas que viajan en carro y tienen asientos
                libres, con aquellas que viajan al mismo lugar y necesitan esos
                asientos.
                <br />
                <br />

                Hablamos de carros. No de caballos.
                <br />
                Aunque si alguien quiere compartir viaje en uno, que tenga lista
                su ensilladura.
                <br />

                <br />

                <strong>Ganas mucho más de lo que das.</strong>
                <br />
                <br />

                Vamos a usar una frase (o idea) muy desgastada, pero nunca mejor
                usada y te contamos los porqués.
                <br />
                <br />
                Es un viaje donde todos ganan.
              </blockquote>
            </v-flex>
          </v-layout>
        </v-container>
      </div>
    </section>

    <section>
      <div class="container-lg">
        <v-tabs v-model="activated" centered grow fixed-tabs>
          <v-tab>
            <span class="textpres2--text font-weight-bold"
              >Para conductores</span
            >
          </v-tab>
          <v-tab>
            <span class="textpres2--text font-weight-bold">Para pasajeros</span>
          </v-tab>
        </v-tabs>
      </div>
    </section>
    <section v-if="activated === 0">
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-center class="text-xs-left mt-3">
          <v-flex xs12 text-xs-left mb-3>
            <h1 class="title-why-h2 textpres2--text">Si eres el conductor</h1>
          </v-flex>
          <v-flex
            xs12
            sm4
            md4
            lg4
            xl4
            text-md-left
            text-xs-center
            mt-5
            order-xs1
          >
            <img
              width="60%"
              src="../../static/img/ilustrations/undraw_savings_re_eq4w.svg"
            />
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs2>
            <h2 class="bluelight--text">
              Ahorro
            </h2>
            <br /><br />
            <span class="text-why textpres3--text"
              >Reducirás los gastos del viaje. Porque podrás cobrar una cantidad
              por cada asiento. (Solo con esta ventaja, ya vale la pena
              compartir tu viaje).<br /><br />
            </span>
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs4 order-sm3>
            <h2 class="bluelight--text">
              Conoce gente
            </h2>
            <br /><br />
            <span class="text-why textpres3--text"
              >Tendrás compañía para viajar. A todos nos gustan las historias,
              pueda que tengas una que contar o haya una que escuchar.</span
            ><br /><br />
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-xs-center mt-5 order-xs3 order-sm4>
            <img
              width="60%"
              src="../../static/img/ilustrations/undraw_unexpected_friends_tg-6-k_2.svg"
            />
          </v-flex>
          <v-flex
            xs12
            sm4
            md4
            lg4
            xl4
            text-md-left
            text-xs-center
            mt-5
            order-xs5
          >
            <img
              width="60%"
              src="../../static/img/ilustrations/undraw_security_on_re_e491.svg"
            />
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs6>
            <h2 class="bluelight--text">
              Te pone pilas
            </h2>
            <br /><br />
            <span class="text-why textpres3--text"
              >Te anima a estar más atento. Eso no solo es bueno para quienes
              llevas, también lo es para vos y para quienes te esperan.<br /><br />
            </span>
          </v-flex>
          <!--
          <v-flex xs12 sm4 md4 lg4 xl4 text-md-left text-xs-center mt-5
            order-xs7 order-sm8>
            <img width="60%" style="border-radius:50%" src="../../static/img/background/voy-llevando.png"></img>
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs8 order-sm7>
              <h2 class="bluelight--text">
               Dinero extra 
              </h2><br /><br />
            <span class="text-why textpres3--text">Gana dinero extra llevando
              encomiendas<br /><br />
            </span>
          </v-flex>
          -->
        </v-layout>
      </div>
    </section>
    <section v-if="activated === 1">
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-center class="text-xs-left mt-3">
          <v-flex xs12 text-xs-left mb-3>
            <h1 class="title-why-h2 textpres2--text">
              Si eres el que busca un asiento
            </h1>
          </v-flex>
          <v-flex
            xs12
            sm4
            md4
            lg4
            xl4
            text-md-left
            text-xs-center
            mt-5
            order-xs1
          >
            <img
              width="60%"
              src="../../static/img/ilustrations/undraw_speed_test_re_pe1f_time.svg"
            />
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs2>
            <h2 class="bluelight--text">
              Ahorra tiempo
            </h2>
            <br /><br />
            <span class="text-why textpres3--text"
              >Viajas más rápido y con menos estrés. No ir parando hasta para
              intentar subir a un oso o a un armadillo en calzoncillo (te lo
              imaginaste, ¿eh?), acelera tu llegada. Y claro, te resta ese
              estrés.</span
            >
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs4 order-sm3>
            <h2 class="bluelight--text">
              Equipaje seguro
            </h2>
            <br /><br />
            <span class="text-why textpres3--text"
              >Tu equipaje está seguro. Si cierras los ojos, cuando los abras
              estarán tus cosas ahí. Nadie se “confundirá involuntariamente”.
              (Si te topas con uno, te queda fácil darle un tas en las
              manos).</span
            ><br /><br />
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-xs-center mt-5 order-xs3 order-sm4>
            <img
              width="60%"
              src="../../static/img/ilustrations/undraw_travelers_re_y25a_bag.svg"
            />
          </v-flex>

          <v-flex
            xs12
            sm4
            md4
            lg4
            xl4
            text-md-left
            text-xs-center
            mt-5
            order-xs5
          >
            <img
              width="60%"
              src="../../static/img/ilustrations/undraw_trip_re_f724.svg"
            />
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs6>
            <h2 class="bluelight--text">
              Vive la experiencia
            </h2>
            <br /><br />
            <span class="text-why textpres3--text"
              >Podrás compartir experiencias, historias… De ellas podrás
              aprender algo. Se te puede ocurrir una idea de negocio o solo
              pasar un buen rato. (En fin, que tu viaje será una experiencia por
              sí mismo). <br /><br />
            </span>
          </v-flex>

          <!--
          <v-flex xs12 sm4 md4 lg4 xl4 text-md-left text-xs-center mt-5
            order-xs7 order-sm8>
            <img width="60%" style="border-radius:50%" src="../../static/img/background/voy-llevando.png"></img>
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs8 order-sm7>
              <h2 class="bluelight--text">
               Encomiendas
              </h2><br /><br />
            <span class="text-why textpres3--text">Envía encomiendas.<br /><br />
            </span>
          </v-flex>

          <v-flex xs12 sm4 md4 lg4 xl4 text-md-left text-xs-center mt-5
                 order-xs9>
            <img style="border-radius:50%" width="60%" src="../../static/img/background/doy-llevando.png"></img>
          </v-flex>
          <v-flex xs12 sm6 mt-5 order-xs10>
              <h2 class="bluelight--text">
                Solicita un viaje
              </h2>
              <br /><br />
              <span class="text-why textpres3--text">Si necesitas un aventón, busca el destino y el día de tu partida. El dinero que aportes para el viaje será utilizado por el conductor para gastos de combustible y peajes.
              <br /><br />
            </span>
          </v-flex>
-->
        </v-layout>
      </div>
    </section>

    <section>
      <div :class="styleBlockSmall">
        <v-layout row wrap full-width justify-center class="text-xs-left mt-3">
          <v-flex xs12 text-xs-left mb-3>
            <h1 class="title-why-h2 textpres2--text">
              Kombicar tiene tres usos
            </h1>
          </v-flex>
          <v-flex xs12 mt-5>
            <router-link :to="linkPublishTrip">
              <h2 class="bluelight--text">
                <v-icon size="30" color="primary">add_circle_outline</v-icon>
                !Te llevo!
              </h2>
            </router-link>
            <br /><br />
            <span class="text-why textpres3--text">
              Si eres conductor y quieres compañeros de viaje o llevar una
              encomienda o las dos.<br />
              Antes debes publicar tu viaje. <br /><br />
            </span>
            <v-flex xs12 text-xs-left>
              <v-btn
                @click="$router.push(linkPublishTrip)"
                dark
                round
                outline
                color="primary"
                >Publicar viaje</v-btn
              >
            </v-flex>
          </v-flex>
          <v-flex xs12 mt-5>
            <router-link to="/search/car/passanger">
              <h2 class="bluelight--text">
                <v-icon color="primary">fas fa-search</v-icon> ¿Me llevas?
              </h2>
            </router-link>
            <br /><br />
            <span class="text-why textpres3--text"
              >Si necesitas un aventón rapidón.<br />
              Para reservar un asiento necesitas antes buscar un viaje.<br />
              Y si no hay uno creado, lo puedes solicitar.<br />
              <br />
            </span>
            <v-flex xs12 text-xs-left>
              <v-btn
                @click="$router.push('/search/car/passenger')"
                dark
                round
                outline
                color="primary"
                >Buscar un viaje</v-btn
              >
            </v-flex>
          </v-flex>
          <v-flex xs12 mt-5>
            <router-link to="/search/car/package">
              <h2 class="bluelight--text">
                <v-icon color="primary">far fa-envelope</v-icon> ¿Me das
                llevando?
              </h2>
            </router-link>
            <br /><br />
            <span class="text-why textpres3--text"
              >Por si quieres enviar una llama. <br />
              Primero busca quién puede llevarla.<br /><br />
            </span>
            <v-flex xs12 text-xs-left>
              <v-btn
                @click="$router.push('/search/car/package')"
                dark
                round
                outline
                color="primary"
                >Enviar encomienda</v-btn
              >
            </v-flex>
          </v-flex>
        </v-layout>
      </div>
    </section>

    <section class="line-height-42 ">
      <div :class="styleBlockSmall">
        <v-flex xs12 text-xs-left pt-5>
          <h1 class="title-why-h2 textpres2--text">
            Otras funciones chéveres que tiene Kombicar
          </h1>
        </v-flex>
        <v-flex xs12 mb-5 mt-5>
          <span class="text-why textpres3--text"
            >Hay mucho trabajo detrás para darte la mayor seguridad
            posible.</span
          >
        </v-flex>
      </div>
      <div class="container-sm mx-auto">
        <v-layout row wrap class="py-4" justify-center>
          <v-flex xs12 mb-5>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img
                    height="120"
                    src="../../static/img/ilustrations/undraw_connected_re_lmq2.svg"
                  />
                  <h2 class="textpres2--text font-weight-black">
                    Transparencia
                  </h2>
                </div>
              </v-card-title>
              <v-card-text
                class="pt-0 textpres3--text text-xs-center subheading font-weight-regular"
              >
                Por ejemplo, podrás ver la información de a quién vas a
                llevar.<br />
                O quién es el conductor y quienes son tus compañeros de viaje.
                <br />
                Nos aseguramos de confirmar los datos de cada persona, para que
                todo sea más transparente. <br />
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12 mb-5>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img
                    height="120"
                    src="../../static/img/ilustrations/undraw_reviews_lp8w.svg"
                  />
                  <h2 class="textpres2--text font-weight-black">Opiniones</h2>
                </div>
              </v-card-title>
              <v-card-text
                class="pt-0 textpres3--text text-xs-center subheading font-weight-regular"
              >
                Podrás calificar el viaje para dar información valiosa a la
                comunidad.
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img
                    height="170"
                    src="../../static/img/ilustrations/undraw_air_support_re_nybl.svg"
                  />
                  <h2 class="textpres2--text font-weight-black">Soporte</h2>
                </div>
              </v-card-title>
              <v-card-text
                class="pt-0 textpres3--text text-xs-center subheading font-weight-regular"
              >
                Además, podrás consultarnos directamente tus dudas y recibir
                soporte por WhatsApp.
              </v-card-text>
            </v-card>
          </v-flex>
          <v-flex xs12 mb-5 mt-5>
            <span class="text-why textpres3--text"
              >Por eso decimos que hay mucho trabajo detrás para darte la mayor
              seguridad posible.</span
            >
          </v-flex>

          <v-flex xs12 mb-5>
            <span class="text-why textpres3--text"
              >Porque queremos conectar tus viajes con los de otros y que esto
              sea una gran experiencia para vos
            </span>
          </v-flex>
          <v-flex xs12 mb-5>
            <span class="text-why textpres3--text">
              Ah, se nos olvidaba. <br />
              Registrarse es gratis, usar la plataforma también. <br />
              Al menos por ahora.
              <br />
            </span>

            <v-btn
              @click="$router.push('/account/signup?step=0')"
              dark
              color="btn-pri-round"
              class="mt-5"
              >Regístrate aquí</v-btn
            >
          </v-flex>
        </v-layout>
      </div>
    </section>

    <!--     
      <section style="background-color:#5dd167" class="mt-2" v-if="listNextTours.length > 0">
      <div :class="styleBlock">
        <v-layout row wrap justify-left align-center>
          <v-flex xs12>
            <v-layout row wrap align-center>
              <h1 class="text-xs-left white--text font-weight-black">Próximos viajes</h1>
              <v-spacer></v-spacer> -->
    <!-- <h3 class="white--text hidden-xs-only font-weight-regular">Mostrar más</h3> -->
    <!--             </v-layout>
          </v-flex>
          <v-flex xs12 v-if="isLoadingNextTours" mt-3>
            <v-layout row wrap>
              <v-flex md3 xs12 v-for="(item, index) in 4" pa-2> -->
    <!-- <LoadingCard class="mx-auto"></LoadingCard> -->
    <!--               </v-flex>
            </v-layout>
            <v-flex xs3 v-for="item in 4" px-2>
            </v-flex>
          </v-flex>
          <v-flex xs12 v-else>
            <v-layout row wrap>
              <v-flex xs12 sm6 md4 pa-2 v-for="(item, index) in listNextTours" :key="`nextT${index}`">
                <v-list class="ma-0 pa-0 radius" two-line>
                  <template>
                    <v-list-tile @click="gotoSearch(item)">
                      <v-list-tile-content class="text-xs-left">
                        <v-list-tile-title>
                          <h3 class="textpres--text font-weight-bold">{{item.tramo.replace('-', '»')}}</h3>
                        </v-list-tile-title>
                      </v-list-tile-content>
                      <v-spacer></v-spacer>
                      <h3 class="textgreen--text">${{item.price}}</h3>
                      <v-icon class="ml-4">fas fa-angle-right</v-icon>
                    </v-list-tile>
                  </template>
                </v-list>
              </v-flex> -->
    <!-- <v-flex xs12> -->
    <!-- <h3 class="white--text hidden-sm-and-up font-weight-regular">Mostrar más</h3> -->
    <!--               </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </div>
    </section> -->

    <!-- 
    <section>
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-center class="text-xs-left mt-3">
          <v-flex xs12 text-xs-left mb-3>
            <h1 class="title-why-h2 textpres2--text">¿Cómo funciona?</h1>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-md-left text-xs-center mt-5 hidden-xs-only>
            <img width="60%" style="border-radius:50%" src="../../static/img/background/voy-llevando.png"></img>
          </v-flex>
          <v-flex xs12 sm6 mt-5>
            <router-link :to="linkPublishTrip">
              <h2 class="bluelight--text">
                <v-icon size="30" color="primary">add_circle_outline</v-icon> !Te llevo!
              </h2 </router-link> <br /><br />
            </router-link>
            <span class="text-why textpres3--text">Si ofreces espacios para viajar, publica tu viaje y el número de asientos disponibles.<br /><br />
            </span>
            <v-flex xs12 text-xs-left>
              <v-btn @click="$router.push(linkPublishTrip)" dark round outline color="primary">Publicar viaje</v-btn>
            </v-flex>
          </v-flex>
          <v-flex xs12 sm6 mt-5>
            <router-link to="/search/car/passanger">
              <h2 class="bluelight--text">
                <v-icon color="primary">fas fa-search</v-icon> ¿Me llevas?
              </h2>
            </router-link>
            <br /><br />
            <span class="text-why textpres3--text">Si necesitas un aventón, busca el destino y el día de tu partida. El dinero que aportes para el viaje será utilizado por el conductor para gastos de combustible y peajes.</span><br /><br />
            <v-flex xs12 text-xs-left>
              <v-btn @click="$router.push('/search/car/passenger')" dark round outline color="primary">Buscar viaje</v-btn>
            </v-flex>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-xs-center mt-5 hidden-xs-only>
            <img width="60%" style="border-radius:50%" src="../../static/img/background/driver.png"></img>
          </v-flex>
          <v-flex xs12 sm4 md4 lg4 xl4 text-md-left text-xs-center mt-5 hidden-xs-only>
            <img style="border-radius:50%" width="60%" src="../../static/img/background/doy-llevando.png"></img>
          </v-flex>
          <v-flex xs12 sm6 mt-5>
            <router-link to="/search/car/package">
              <h2 class="bluelight--text">
                <v-icon color="primary">far fa-envelope</v-icon> ¿Me das llevando?
              </h2>
            </router-link> <br /><br />
            <span class="text-why textpres3--text">{{APP_NAME}} también lleva tus sobres y paquetes.<br /><br />
            </span>
            <v-flex xs12 text-xs-left>
              <v-btn @click="$router.push('/search/car/package')" dark round outline color="primary">Enviar encomienda</v-btn>
            </v-flex>
          </v-flex>
        </v-layout>
      </div>
    </section>
    <section>
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-left class="pt-5">
          <v-flex xs12 mb-3>
            <h1 class="title-why textpres2--text font-weight-black">Fácil y rápido</h1>
          </v-flex>
          <v-flex xs12 md4 text-xs-left>
            <v-layout row wrap>
              <v-flex xs12 text-xs-left>
                <h2 class="primary--text">Crea tu cuenta</h2>
              </v-flex>
              <v-flex xs12>
                <h3 class="textpres3--text font-weight-regular">Mira como crear y configurar una cuenta<br />para ir llevando o que te vayan llevando</h3>
              </v-flex>
              <v-flex xs12 mt-3 text-xs-left>
                <youtube :video-id="videos[0]" player-width="333" player-height="200"></youtube>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12 md4 text-xs-left>
            <v-layout row wrap>
              <v-flex xs12 text-xs-left>
                <h2 class="primary--text">Vas llevando - Publica tu viaje</h2>
              </v-flex>
              <v-flex xs12>
                <h3 class="textpres3--text font-weight-regular">Mira como publicar tu viaje <br />para ir llevando</h3>
              </v-flex>
              <v-flex xs12 mt-3 text-xs-left>
                <youtube :video-id="videos[1]" player-width="333" player-height="200"></youtube>
              </v-flex>
            </v-layout>
          </v-flex>
          <v-flex xs12 md4 text-xs-left>
            <v-layout row wrap>
              <v-flex xs12 text-xs-left>
                <h2 class="primary--text">Busca quien te te pueda llevar</h2>
              </v-flex>
              <v-flex xs12>
                <h3 class="textpres3--text font-weight-regular">Mira como reservar un viaje<br />y elegir al mejor anfitrión de tu aventón</h3>
              </v-flex>
              <v-flex xs12 mt-3 text-xs-left>
                <youtube :video-id="videos[2]" player-width="333" player-height="200"></youtube>
              </v-flex>
            </v-layout>
          </v-flex>
        </v-layout>
      </div>
    </section>
    -->
    <!--
    <section>
      <div :class="styleBlock">
        <v-layout row wrap full-width justify-center>
          <v-flex xs12 text-xs-center>
            <h1 class="textpres2--text">Seguridad de {{APP_NAME}}</h1>
          </v-flex>
          <v-flex xs12 sm12 md6 lg6 xl6 pr-4 mb-5 text-xs-center pt-3>
            <span class="title-why textpres2--text">Confianza</span><br /><br />
            <img height="70%" width="70%" src="../../static/img/ilustraciones/undraw_Security_on_ff2u.svg"></img>
          </v-flex>
          <v-flex xs12 sm12 md6 lg6 xl6 mb-5>
            <br /><br />
            <span class="text-why textpres3--text">
              Nos aseguramos de confirmar los datos de cada persona, para que todo sea más transparente. 
              <br/><br/>
              cuando compartes un viaje con
              {{APP_NAME}} viajas con un usuario que forma parte de una
              comunidad de confianza. todos los usuarios tienen certificaciones
            que garantizan su identidad. las certificaciones te ayudan a elegir
            a tu compañero de viaje ideal para que tengas el mejor viaje a
          través de {{APP_NAME}}.<br /><br />consulta los perfiles de los
          conductores y pasajeros para conocer la opinión de otros viajeros que han viajado con ellos.</span><br />
          </v-flex>
        </v-layout>
      </div>
    </section>
    -->

    <section class="line-height-42">
      <div :class="styleBlockSmall">
        <v-layout row wrap full-width justify-center class="text-xs-left mt-3">
          <v-flex xs12 text-xs-center>
            <h1 class="textpres2--text">
              Preguntas que te podrías estar haciendo
            </h1>
          </v-flex>
          <v-flex mt-5>
            <v-layout column>
              <v-flex xs12>
                <span class="text-why textpres3--text">
                  <br />
                  <strong>
                    ¿Cómo me fijo si un usuario es seguro?
                  </strong>
                  <br />
                  <br />
                  Puedes ver la descripción de su perfil, la calificación que
                  tenga y los comentarios de los viajes completados.<br />
                  La idea es que todo el grupo pueda ayudar a que este servicio
                  se mantenga seguro, crezca y se puedan beneficiar más personas
                  de él.
                </span>
              </v-flex>
            </v-layout>
          </v-flex>

          <v-flex xs12 mt-3>
            <span class="text-why textpres3--text">
              <br />
              <strong>
                ¿Para publicar un viaje, solo tengo que registrarme?
              </strong>
              <br />
              <br />
              Es el primer paso.<br />
              El segundo es cumplir con requisitos de seguridad como la
              verificación del: email, teléfono, CI, Licencia de conducir, Foto
              de perfil y placa del vehículo.<br />
              Estos datos no serán públicos. Solo serán verificados por Kombicar
              y en el perfil asomará que están validados, cuando lo estén.<br />
              Cuando reserven tu viaje, los pasajeros podrán ver la placa de tu
              carro y tu teléfono para cuadrar mejor detalles del viaje.
            </span>
          </v-flex>

          <v-flex xs12 mt-3>
            <span class="text-why textpres3--text">
              <br />
              <strong>
                ¿El uso de la plataforma es gratuito?
              </strong>
              <br />
              <br />
              Sí, totalmente.<br />

              Y si te está gustando, pero sobre todo te está siendo útil,
              colaborarnos pulsando

              <router-link to="/we/donate" class="third--text">
                PA LAS COLAS
              </router-link>
              <br />
              La cantidad es irrelevante, tu acolite es lo que te hace chévere.
              <br />
              <router-link to="/we/donate" class="third--text">
                PA LAS COLAS
              </router-link>
            </span>
          </v-flex>

          <v-flex xs12 mt-3>
            <span class="text-why textpres3--text">
              <br />
              <strong>
                ¿Qué hago si hay cosas que no me gustaron del viaje?
              </strong>
              <br />
              <br />
              Seas el que conduce o el que pidió un aventón.<br />
              Tienes que calificar el viaje y contar tu experiencia. <br />
              Como eres parte de la comunidad, esa acción, ayuda a mantenerla segura y cómoda para ti
              y al resto de la comunidad.
              <br />
              <br />
            </span>
          </v-flex>

          <v-flex xs12 mt-3>
            <span class="text-why textpres3--text">
              <strong>
                ¿Cómo se mantiene la plataforma?
              </strong>
              <br />
              <br />
              Muy buena pregunta.
              <br />
              En este botón tu respuesta.
            </span>
          </v-flex>
          <v-flex mt-5 xs12 text-xs-left flexbox>
            <v-btn
              @click="$router.push('/we/donate')"
              dark
              class="btn-third-round"
              color="third"
            >
              <v-icon left dark>favorite</v-icon>
              Pa las colas
            </v-btn>
          </v-flex>
        </v-layout>
      </div>
    </section>

    <Footer></Footer>
  </div>
</template>
<script>
// import LeafletGeocoder from 'leaflet-control-geocoder';
import { HTTPFREE, APP_NAME } from "../app.config";
import moment from "moment";
// import app_footer from './Footer'

// const LoadingCard = () => import(
//   './cards/Loading'
// );

const Footer = () =>
  import(
    /* webpackChunkName: "app-footer" */
    "./Footer"
  );

export default {
  components: {
    // LoadingCard,
    Footer,
  },
  data() {
    return {
      activated: 0,
      videos: ["eiqjgBaOuh0", "-cXT0a5O2fE", "tTahGCfuIPA"],
      accesFromPhone: false,
      isLogin: false,
      APP_NAME: APP_NAME,
      styleBlock: "container-lg mx-auto",
      styleBlockSmall: "container-sm mx-auto",
      COMPANY_DOMAIN: "/" + localStorage.getItem("domain"),
      linkPublishTrip: "",
      name: "",
      isLoadingAffiliates: false,
      isLoadingNextTours: false,
      listServiceTours: [],
      listValidCompanies: "",
      listNextTours: "",
      serviceTour: "",
      config: "",
      origen: "",
      destino: "",
      fechaSalida: "",
      ciudad: "",
      canton: "",
      trips: [],
      showMore: false,
    };
  },
  methods: {
    gotoSearch(item) {
      let nameDeparture = item.lugar_origen.city;
      let departureCountry = item.lugar_origen.country;
      let nameArrival = item.lugar_destino.city;
      let arrivalCountry = item.lugar_destino.country;
      let departureDate = moment(item.shortdate, "YYYY-MM-DD").format(
        "DD-MM-YYYY"
      );

      this.$router.push(
        `/search?departure=${nameDeparture}&dcountry=${departureCountry}&arrival=${nameArrival}&acountry=${arrivalCountry}&departure_date=${departureDate}&isreturn=false&return_date=${departureDate}&adult=1&type_departure=city&type_arrival=city&city_departure=${nameDeparture}&city_arrival=${nameArrival}&street_departure=${nameDeparture}&street_arrival=${nameArrival}`
      );
    },
    getLinkTrip(trip) {
      return trip.type + "/" + trip.departure.city + "/" + trip.arrival.city;
    },
    goToTour(tour) {
      if (tour.isActiveSaleInternet && tour.hasUnity) {
        let link =
          tour.company.domain + `/booking/tour/${tour.idTour}/track/${tour.id}`;
        this.$router.push(link);
      }
    },
    getTimeArrived(val) {
      return val.substring(0, 5);
    },
    async getNextTours() {
      this.isLoadingNextTours = true;
      let data = {
        global: true,
        departure: moment().format("DD-MM-YYYY"),
        dateEnd: moment()
          .add("3", "days")
          .format("DD-MM-YYYY"),
      };

      HTTPFREE.post("global/all/tours", data, this.config)
        .then((res) => {
          // console.log(res)
          this.isLoadingNextTours = false;
          this.listNextTours = res.data;
        })
        .catch((err) => {
          console.log(err);
          this.isLoadingNextTours = false;
          this.listNextTours = [];
        });
    },
  },
  created() {
    this.linkPublishTrip = this.COMPANY_DOMAIN + "/admin/routes/new/departure";
    this.isLogin = localStorage.getItem("token") ? true : false;
  },
  mounted: function() {
    //add this to show the next tours
    /*this.getNextTours();*/
  },
};
</script>
<style scoped>
.v-sheet--offset {
  top: -50px;
  position: relative;
  /*border-radius: 12px ! important;*/
}

.start {
  background-image: url(../..//static/img/ilustraciones/bg_shape.png);
  width: 100%;
  background-size: cover;
  background-repeat: no-repeat;
  background-position: left top;
}

.options {
  /*  background-image:url(/static/img/ilustraciones/hero-e8c015ff.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.seguridades {
  /*  background-image:url(/static/img/ilustraciones/hero-e5374f0e.svg);*/
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
}

.steps {
  background-image: url(../../static/img/background/974defd5-6f52-4a31-befd-018ca36d652d.png);
  background-repeat: no-repeat;
  background-size: auto;
  background-position: bottom;
  height: 820px;
}

.page {
  background-image: linear-gradient(to top, #e9eeff, #fff);
}

.header {
  color: #484848 !important;
  background-repeat: no-repeat;
  min-height: 750px;
  background-size: cover;
  background-position: center;
  /*margin-top: -75px;*/
  font-weight: bold;
  line-height: 42px !important;
  letter-spacing: -0.8px !important;
  background-image: url(../..//static/img/ilustraciones/swoosh-background.svg);
}

/*color: #484848 !important;*/
.-box {
  max-width: 75%;
  text-align: left;
  margin: auto;
}

.text-why {
  font-size: 18px;
  /*line-height: 24px;*/
  /*color: #484848;*/
  font-weight: 400 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
  line-height: 42px;
}

.text-idea {
  font-size: 17px;
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 300 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-why {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 700 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-head display-2 {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 600 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

.title-why-h2 {
  /*line-height: 24px;*/
  color: #484848;
  font-weight: 600 !important;
  /*font-family: Circular, -apple-system, BlinkMacSystemFont, Roboto, Helvetica Neue, sans-serif !important;*/
  text-align: left;
}

a {
  text-decoration-line: none;
}

.color-caja-infocom-public {
  background-color: #5151c9 !important;
}

.container-info {
  max-width: 1200px;
  margin: auto;
}

.container {
  max-width: 1012px !important;
}

/*.btn-pri {
  background: linear-gradient(#aeb7ff, #5468ff);
  box-shadow: 0 7px 13px -3px rgba(45, 35, 66, 0.3), 0 2px 4px 0 rgba(45, 35, 66, 0.4), inset 0 -2px 0 0 #4b58ba;
  text-shadow: 0 1px 0 #4b5ef0;

}*/

.titulo {
  display: block;
  font-size: 2em;
  margin-block-start: 0.67em;
  margin-block-end: 0.67em;
  margin-inline-start: 0px;
  margin-inline-end: 0px;
  font-weight: bold;
}

.spa {
  letter-spacing: -0.04em !important;
  line-height: 32px !important;
  font-family: "Poppins", sans-serif !important;
  letter-spacing: -0.1px !important;
}

.radius {
  border-radius: 2px;
}

.display-4 {
  font-size: calc(14px + 4vw) !important;
}

.display-3 {
  font-size: calc(14px + 3vw) !important;
}

.display-2 {
  font-size: calc(14px + 2vw) !important;
}

.display-1 {
  font-size: calc(14px + 1vw) !important;
}

.color-header-bcf-primary {
  /*background-color: linear-gradient(302deg, #060f2c, #3e3a6b) ! important;*/
}

.header-bcf-primary {
  padding: 0px !important;
  /*background-image: url(/static/img/ilustraciones/hero-circles-a5159d5b.svg);*/
  /*background-color: blue;*/
  /*background-image: url(/static/img/ilustraciones/undraw_adventure_4hum.svg);*/
}

.general-font {
  font-family: "Poppins", sans-serif !important;
}

.xYKXuOv-pP {
  color: #292b32 !important;
  font-size: 22px !important;
  font-weight: 300 !important;
  letter-spacing: 1px !important;
  line-height: 34px !important;
  -webkit-transform: translateY(-20px) !important;
  -ms-transform: translateY(-20px) !important;
  transform: translateY(-20px) !important;
}

.faq {
  background-color: #f7f8fa !important;
}

strong {
  font-weight: 600;
}
</style>
