<template>
  <div class="container-562">
    <div class="mx-auto mt-3">
      <v-container grid-list-md class="mt-0 pt-0">
        <v-layout row wrap>
          <v-flex xs12 py-1>
            <v-card max-width="520" flat class="mx-auto">
              <v-layout row wrap>
                <v-img src="../static/img/background/horseandgirl-min.png">
                  <span
                    style="font-size:20px !important; line-height:0px"
                    class="textpres--text text-xs-left general-font font-weight-regular"
                  >
                    Un <strong>viaje</strong><br />donde todos<br /><strong
                      >ganan</strong
                    >
                  </span>
                </v-img>
              </v-layout>
            </v-card>
          </v-flex>
          <!--
          <v-flex xs12>
            <span class="text-why-2 textpres2--text">
              <strong>
                ¿Cómo se mantiene la plataforma?
              </strong>
              <br />
              Muy buena pregunta.
              <br />
              En este link tu respuesta.
            </span>
            <router-link to="/we/donate" class="third--text text-why">
              PA LAS COLAS
            </router-link>
          </v-flex>
          <v-flex xs12>
            <v-divider></v-divider>
          </v-flex>
          -->
        </v-layout>
      </v-container>
    </div>
    <section class="pt-3">
      <v-layout row wrap full-width justify-center>
        <v-flex xs12 class="text-xs-left">
          <div
            class="text-why-2 mx-0 textpres2--text
              px-0 container-sm"
          >
            <strong>Todos nos movemos de un sitio a otro</strong>
            <br />
            <br />
            Algunos más seguido, otros con menos frecuencia, pero en la
            necesidad principal, no hay diferencia.
            <br />
            <br />
            Y cuando de largas distancias se trata, siempre necesitamos de un
            vehículo.
            <br />
            <br />
            Unos buscan un carro con asientos libres.
            <br />
            <br />
            Otros viajan pensando que podrían llevar a personas en su coche.
            <br />
            <br />

            <strong>Nos descubriste.</strong>
            <br />
            <br />
            Tenemos un camino para esas dos necesidades.
            <br />
            Nuestra plataforma se encarga de conectar viajes de larga distancia.
            <br />
            Hacemos que esas dos flechas den en el mismo centro.
            <br />

            <br />
            <strong>
              ¿Cuáles flechas?
            </strong>

            <br />
            <br />
            → Asientos y carros.

            <br />
            <br />
            → Carros y asientos.
            <br />
            <br />
            <strong>
              Es lo que hacemos
            </strong>
            <br />
            <br />
            Conduce seguro y ahorra en cada viaje.
            <br />
            Invita a otros a reservar tus asientos.
            <br />
            Menos autos vacíos, más personas conectadas.
            <br />
            Viajes flexibles para todos: súbete cuando quieras, comparte si puedes.
            <br />
            <br />

            Hablamos de carros. No de caballos.
            <br />
            Aunque si alguien quiere compartir viaje en uno, que tenga lista su
            ensilladura.
            <br />

            <br />

            <strong>Es un viaje donde todos ganan</strong>
          </div>
        </v-flex>
        <!--
        <v-flex xs12 text-xs-center mt-5>
          <v-divider></v-divider>
        </v-flex>
        -->
      </v-layout>
    </section>
    <section>
      <v-layout row wrap>
        <v-flex xs12>
          <v-layout justify-center row wrap>
            <v-flex xs12 mb-4 text-xs-center>
              <h1 class="secondary--text">
                Si eres el conductor
              </h1>
            </v-flex>
            <v-flex xs12 text-xs-center>
              <img
                width="320px"
                src="../../static/img/ilustrations/driverfinal-min.png"
              />
            </v-flex>
            <v-flex xs12 text-xs-center>
              <span class="secondary--text text-why-3">
                Ahorra
              </span>
              <br />
              <span class="text-why-2 textpres2--text"
                >Reducirás los gastos del viaje. Porque podrás cobrar una
                cantidad por cada asiento. (Solo con esta ventaja, ya vale la
                pena compartir tu viaje).<br />
              </span>
            </v-flex>
            <v-flex xs12 text-xs-center mt-5>
              <span class="secondary--text text-why-3">
                Conoce gente
              </span>
              <br />

              <span class="text-why-2 textpres2--text"
                >Tendrás compañía para viajar. A todos nos gustan las historias,
                pueda que tengas una que contar o haya una que escuchar.</span
              ><br />
            </v-flex>

            <v-flex xs12 text-xs-center mt-5>
              <span class="secondary--text text-why-3">
                Te pone pilas
              </span>
              <br />

              <span class="text-why-2 textpres2--text"
                >Te anima a estar más atento. Eso no solo es bueno para quienes
                llevas, también lo es para ti y para quienes te esperan.<br /><br />
              </span>
            </v-flex>
            <v-flex xs12 text-xs-center mt-2>
              <v-btn
                @click="$router.push(linkPublishTrip)"
                dark
                color="btn-pri-round"
                >Publica tu viaje</v-btn
              >
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </section>
    <section>
      <v-layout>
        <v-flex xs12>
          <v-layout justify-center row wrap>
            <v-flex xs12 text-xs-center mb-5>
              <v-divider></v-divider>
            </v-flex>
            <v-flex xs12 mb-4 text-xs-center>
              <h1 class="secondary--text">
                Si eres el que busca un asiento
              </h1>
            </v-flex>

            <v-flex xs12 text-xs-center>
              <img
                width="300px"
                src="../../static/img/ilustrations/passengersfinal-min.png"
              />
            </v-flex>
            <v-flex xs12 text-xs-center>
              <span class="secondary--text text-why-3">
                Más rápido, más cómodo
              </span>
              <br />
              <span class="text-why-2 textpres2--text">
                No detenerse hasta para intentar subir a un armadillo en
                calzoncillo rojo (te lo imaginaste ¿eh?), acelera tu llegada.<br />
                El tiempo ahorrado te da comodidad y claro, te resta ese estrés.
              </span>
            </v-flex>

            <v-flex xs12 text-xs-center mt-5>
              <span class="secondary--text text-why-3">
                Equipaje seguro
              </span>
              <br />
              <span class="text-why-2 textpres2--text">
                Tu equipaje está seguro. Si cierras los ojos, cuando los abras
                tus cosas seguirán ahí.
              </span>
            </v-flex>

            <v-flex xs12 text-xs-center mt-5>
              <span class="secondary--text text-why-3">
                Vive la experiencia
              </span>
              <br />

              <span class="text-why-2 textpres2--text"
                >Podrás compartir experiencias, historias… <br />De ellas podrás
                aprender algo. <br />Se te puede ocurrir una idea de negocio o
                solo pasar un buen rato. (En fin, que tu viaje será una
                experiencia por sí mismo). <br /><br />
              </span>
            </v-flex>
            <v-flex xs12 text-xs-center mt-2>
              <v-btn
                @click="$router.push('/search/options')"
                dark
                color="btn-pri-round"
                >Encuentra tu viaje</v-btn
              >
            </v-flex>
          </v-layout>
        </v-flex>
      </v-layout>
    </section>

    <section>
      <div :class="styleBlockSmall">
        <v-layout row wrap full-width justify-center class="text-xs-left">
          <v-flex xs12 text-xs-center mb-5>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 text-xs-center mb-3>
            <h1 class="textpres2--text">
              Kombicar tiene tres usos
            </h1>
          </v-flex>
          <v-flex xs12 text-xs-center mt-4>
            <img
              width="290px"
              src="../../static/img/ilustrations/gift-min.png"
            />
          </v-flex>
          <v-flex xs12 mt-5 text-xs-center>
            <router-link :to="linkPublishTrip">
              <span class="textpres2--text text-why-3">
                <v-icon size="24" color="secondary">add_circle_outline</v-icon>
                Crear viaje
              </span>
            </router-link>
            <br /><br />
            <span class="text-why-2 textpres2--text">
              Si eres conductor y quieres compañeros de viaje o llevar una
              encomienda o las dos, Primero debes crear tu viaje.
              <br /><br />
            </span>
            <v-flex xs12 text-xs-center>
              <v-btn
                @click="$router.push(linkPublishTrip)"
                dark
                round
                outline
                color="primary"
                >Crear viaje</v-btn
              >
            </v-flex>
          </v-flex>
          <v-flex xs12 mt-5 text-xs-center>
            <router-link to="/search/options">
              <span class="secondary--text text-why-3">
                <v-icon size="20" color="secondary">fas fa-search</v-icon>
                Solicitar un aventón
              </span>
            </router-link>
            <br /><br />
            <span class="text-why-2 textpres2--text"
              >Si necesitas un aventón.<br />
              Busca un viaje. <br />
              Si no hay uno creado lo puedes solicitar.<br />
              <br />
            </span>
            <v-flex xs12 text-xs-center>
              <v-btn
                @click="$router.push('/search/options')"
                dark
                round
                outline
                color="primary"
                >Buscar un viaje</v-btn
              >
            </v-flex>
          </v-flex>
          <v-flex xs12 mt-5 text-xs-center>
            <router-link to="/search/options">
              <span class="secondary--text text-why-3">
                Encomiendas
              </span>
            </router-link>
            <br /><br />
            <span class="text-why-2 textpres2--text"
              >Por si quieres enviar los panes para el café de la tarde, primero
              busca quién pueda llevarlos. <br />
              Y si no hay nadie, lo puedes solicitar.<br />
              <br />
            </span>
            <v-flex xs12 text-xs-center>
              <v-btn
                @click="$router.push('/search/options')"
                dark
                round
                outline
                color="primary"
                >Buscar un viaje</v-btn
              >
            </v-flex>
          </v-flex>
        </v-layout>
      </div>
    </section>

    <section class="line-height-42 ">
      <div :class="styleBlockSmall">
        <v-flex xs12 text-xs-center mb-5>
          <v-divider></v-divider>
        </v-flex>
        <v-flex xs12 text-xs-center>
          <h1 class="textpres2--text">
            Otras funciones chéveres que tiene Kombicar
          </h1>
        </v-flex>
        <v-flex xs12 mb-5 mt-5 text-xs-center>
          <span class="text-why-2 textpres2--text"
            >Hay mucho trabajo detrás para darte la mayor seguridad
            posible.</span
          >
        </v-flex>
      </div>
      <div class="container-sm mx-auto">
        <v-layout row wrap class="py-4" justify-center>
          <v-flex xs12 my-2>
            <v-card class="elevation-0 transparent px-0 mx-0">
              <v-card-title
                primary-title
                class="pt-0 layout justify-center px-0
                mx-0"
              >
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img
                    height="270"
                    src="../../static/img/ilustrations/transparency2-min.png"
                  />
                  <h2 class="textpres2--text font-weight-black">
                    Transparencia
                  </h2>
                </div>
              </v-card-title>
              <div class="pt-0 textpres2--text text-xs-center text-why-2">
                Por ejemplo, podrás ver la información de a quién vas a
                llevar.<br />
                O quién es el conductor y quienes son tus compañeros de viaje.
                <br /><br />
                Nos aseguramos de confirmar los datos de cada persona, para que
                todo sea más transparente. <br />
              </div>
            </v-card>
          </v-flex>
          <v-flex xs12 my-5>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 my-2>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img
                    width="270"
                    src="../../static/img/ilustrations/stars2-min.png"
                  />
                  <h2 class="textpres2--text font-weight-black">Opiniones</h2>
                </div>
              </v-card-title>
              <div class="pt-0 textpres2--text text-xs-center text-why-2">
                Podrás calificar el viaje para dar información valiosa a la
                comunidad.
                <br />
                <br />

                También podrás ver la calificación del conductor. Esto como tal,
                ya es un filtro de fiabilidad.
              </div>
            </v-card>
          </v-flex>
          <v-flex xs12 my-5>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 my-2>
            <v-card class="elevation-0 transparent">
              <v-card-title primary-title class="pt-0 layout justify-center">
                <div class="text-ico-head text-xs-center">
                  <!-- <v-icon large class="textpres3--text" color="primary">fas fa-couch</v-icon> -->
                  <img
                    height="250"
                    src="../../static/img/ilustrations/help.png"
                  />
                  <h2 class="textpres2--text font-weight-black">Soporte</h2>
                </div>
              </v-card-title>
              <div class="pt-0 textpres2--text text-xs-center text-why-2">
                Además, podrás consultarnos directamente tus dudas y recibir
                soporte por
                <a href="https://wa.me/593967646557">
                  <span class="primary--text">WhatsApp</span> </a
                >.
              </div>
            </v-card>
          </v-flex>
          <v-flex xs12 my-5>
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 mb-5 mt-5 text-xs-center>
            <span class="text-why-2 textpres2--text"
              >Por eso decimos que hay mucho trabajo detrás para darte la mayor
              seguridad posible.</span
            >
          </v-flex>

          <v-flex xs12 mb-5 text-xs-center>
            <span class="text-why-2 textpres2--text"
              ><strong
                >Porque queremos conectar tus viajes con los de otros y que esto
                sea una gran experiencia para ti.
              </strong>
            </span>
          </v-flex>
          <v-flex xs12 text-xs-center my-5 v-if="!$store.state.isAuthenticated">
            <v-divider></v-divider>
          </v-flex>
          <v-flex xs12 text-xs-center v-if="!$store.state.isAuthenticated">
            <span class="text-why-2 textpres2--text mt-5">
              Ah, se nos olvidaba. <br />
              Registrarse es gratis, usar la plataforma también.

              <!--
              <br />
              <router-link to="/we/donate" class="third--text">
                Y nos gustaría mantenerla así.
              </router-link>
              <br />
              -->
            </span>

            <v-btn
              @click="$router.push('/account/signup?step=0')"
              dark
              color="btn-pri-round"
              class="mt-4"
              >Regístrate aquí</v-btn
            >
          </v-flex>
          <v-flex xs12 text-xs-center mt-5>
            <v-divider></v-divider>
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

          <v-flex xs12 text-xs-center mt-2>
            <img
              width="320px"
              src="../../static/img/ilustrations/passenger-min.png"
            />
          </v-flex>
          <v-flex>
            <v-layout column>
              <v-flex xs12>
                <span class="text-why-2 textpres2--text">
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
            <span class="text-why-2 textpres2--text">
              <br />
              <strong>
                ¿Para publicar un viaje, solo tengo que registrarme?
              </strong>
              <br />
              <br />
              Es el primer paso.<br /><br />
              El segundo es cumplir con requisitos de seguridad como: la
              verificación del email, teléfono, CI, licencia de conducir, foto
              de perfil.<br />
              Estos datos no serán públicos. Solo serán verificados por Kombicar
              y en tu perfil aparecerán que están validados.<br /><br />
              Cuando reserven tu viaje, los pasajeros recibirán tu número de
              teléfono para contactarte y acordar mejor los detalles del viaje.
            </span>
          </v-flex>

          <v-flex xs12 mt-3>
            <span class="text-why-2 textpres2--text">
              <br />
              <strong>
                ¿El uso de la plataforma es gratuito?
              </strong>
              <br />
              <br />
              Sí, totalmente.<br />

              Queremos mantenerla así y tu puedes ayudar a que siga de esa
              forma. <br />
              ¿Cómo? Pulsando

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
            <span class="text-why-2 textpres2--text">
              <br />
              <strong>
                ¿Qué hago si hay cosas que no me gustaron del viaje?
              </strong>
              <br />
              <br />
              Seas el que conduce o el que pidió un aventón, tienes que
              calificar el viaje y contar tu experiencia. <br />
              Como eres parte de la comunidad, esa acción, ayuda a mantenerla
              segura y cómoda para ti y toda la comunidad.
              <br />
              <br />
            </span>
          </v-flex>

          <v-flex xs12 mt-3>
            <span class="text-why-2 textpres2--text">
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

          <v-flex xs12 text-xs-center mt-5>
            <v-divider></v-divider>
          </v-flex>
        </v-layout>
      </div>
    </section>

    <Footer></Footer>
  </div>
</template>
<script>
// import LeafletGeocoder from 'leaflet-control-geocoder';
import { APP_NAME } from "../app.config";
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
      styleBlock: "container-sm mx-auto",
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
  },
  created() {
    this.linkPublishTrip =
      this.COMPANY_DOMAIN + "/admin/routes/new/modal-meeting";
    /*this.linkPublishTrip = "/account/signup";*/
    this.isLogin = localStorage.getItem("token") ? true : false;
  },
  mounted: function() {},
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
  /*background-image: url(../../static/img/background/974defd5-6f52-4a31-befd-018ca36d652d.png);*/
  background-image: url(../../static/img/background/2c43c13f-05ce-4141-9a15-3bc98778fc15-5-min.png);
  background-repeat: no-repeat;
  background-size: contain;
  background-position: bottom;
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

.text-why-2 {
  font-size: 18px;
  font-weight: 300 !important;
  line-height: 42px;
}

.text-why-3 {
  font-size: 18px;
  font-weight: 500 !important;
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
