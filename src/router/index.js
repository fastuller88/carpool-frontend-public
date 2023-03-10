import Vue from "vue";
import Router from "vue-router";
import store from "../store";

Vue.use(Router);

const routerOptions = [
  {
    path: "/",
    meta: "both",
    name: "home",
    component: "Home",
  },

  {
    path: "/:company/admin/request/tours",
    meta: "both",
    name: "request",
    component: "RequestTours",
  },
  {
    path: "/options-access",
    meta: "both",
    name: "options-download",
    component: "OptionsDownload",
  },
  {
    path: "/we/more",
    meta: "both",
    name: "more-app",
    component: "MoreApp",
  },
  {
    path: "/we/donate",
    meta: "both",
    name: "donate",
    component: "we/Donate",
  },
  {
    path: "/we/donate/thank-you",
    meta: "both",
    name: "thankyou",
    component: "we/ThankYou",
  },
  {
    path: "/:domain",
    // meta: {scoped: 'public', title: 'Boletos de bus online', build: true, type: 'domain'},
    // meta: {scoped: 'public', title: '', build: true, type: 'domain'},
    meta: "both",
    component: "search/schedule/SearchSchedule",
    name: "search",
  },
  {
    path: "/:company/admin/evaluate/:idMessage",
    name: "evaluate",
    component: "admin/evaluate/Evaluate",
  },
  {
    path: "/:company/admin/settings/certifications/phone",
    name: "valid-phone",
    component: "account/ValidPhone",
  },
  {
    path: "/:company/admin/successful/:type",
    name: "notify",
    component: "admin/notify/Successful",
  },
  {
    path: "/:company/admin/messages/list",
    name: "messages-list",
    component: "admin/messages/ListMessages",
  },
  {
    path: "/:company/admin/messages/notification/:idMessage",
    name: "notification-message",
    component: "admin/messages/Notification",
  },
  {
    path: "/:company/admin/messages/chat/:idMessage",
    name: "chat",
    component: "admin/messages/Chat",
  },
  {
    path: "/booking/find/:idBooking/:idMessage",
    component: "ticket/Tickets",
    name: "ticket-message-public",
    meta: "both",
  },
  {
    path: "/booking/find/:idBooking",
    component: "ticket/Tickets",
    name: "ticket-booking-public",
    meta: "both",
  },
  {
    path: "/user/profile/:idCompany",
    meta: "both",
    name: "public-profile",
    component: "profile/PublicProfile",
  },
  {
    path: "/user/profile/:idCompany/reviews",
    meta: "both",
    name: "public-profile-reviews",
    component: "profile/Reviews",
  },
  {
    path: "/booking/tour/:idTour/track/:idTrack/:totalPassangers",
    component: "booking/Booking",
    meta: "both",
    name: "booking",
  },
  {
    path: "/booking/tour/:idTour/track/:idTrack/:totalBox/:totalFolder",
    component: "booking/BookingPackages",
    meta: "both",
    name: "booking-packages",
  },
  {
    path: "/search/trip/info/:idTour/track/:idTrack/:totalBox/:totalFolder",
    component: "booking/InfoTrip",
    meta: "both",
    name: "info-trip-packages",
  },
  {
    path: "/search/trip/info/:idTour/track/:idTrack/:totalPassangers",
    component: "booking/InfoTrip",
    meta: "both",
    name: "info-trip",
  },
  {
    path: "/offer/trip/passenger/:idTour/track/:idTrack/:totalPassangers",
    component: "offer/OfferTrip",
    name: "offer-trip-passenger",
  },
  {
    path: "/offer/trip/package/:idTour/track/:idTrack/:totalBox/:totalFolder",
    component: "offer/OfferTrip",
    name: "offer-trip-package",
  },
  {
    path: "/search/chat/trip/info/:idTour/track/:idTrack/:totalPassangers",
    component: "booking/InfoTrip",
    name: "info-trip-private",
  },
  {
    path: "/:company/admin/routes/new/departure",
    name: "departure",
    component: "admin/route/trip/Departure",
  },
  {
    path: "/:company/admin/routes/new/departure/meeting",
    name: "departure-meeting",
    component: "admin/route/trip/DepartureMeeting",
  },
  {
    path: "/:company/admin/routes/new/arrival",
    name: "arrival",
    component: "admin/route/trip/Arrival",
  },
  {
    path: "/:company/admin/routes/new/arrival/meeting",
    name: "arrival-meeting",
    component: "admin/route/trip/ArrivalMeeting",
  },
  {
    path: "/:company/admin/routes/new/stopover",
    name: "stopover-list",
    component: "admin/route/trip/ListStopOvers",
  },
  {
    path: "/:company/admin/routes/new/stopover/add",
    name: "stopover-add",
    component: "admin/route/trip/StopOverAdd",
  },
  {
    path: "/:company/admin/routes/new/stopover/meeting/:idStopOver",
    name: "stopover-meeting",
    component: "admin/route/trip/StopOverMeeting",
  },
  {
    path: "/:company/admin/routes/new/plan",
    name: "plan-route",
    component: "admin/route/trip/PlanRoute",
  },
  {
    path: "/:company/admin/routes/new/plan/:idStop",
    name: "plan-route-map",
    component: "admin/route/trip/StopInRoute",
  },
  {
    path: "/:company/admin/routes/new/departure-date",
    name: "departure-date",
    component: "admin/route/trip/DepartureDate",
  },
  {
    path: "/:company/admin/routes/new/departure-time",
    name: "departure-time",
    component: "admin/route/trip/DepartureTime",
  },
  {
    path: "/:company/admin/routes/new/seats",
    name: "seats",
    component: "admin/route/trip/Seats",
  },
  {
    path: "/:company/admin/routes/new/modal-tour",
    name: "modal-tour",
    component: "admin/route/trip/ModalTrip",
  },
  {
    path: "/:company/admin/routes/new/modal-meeting",
    name: "modal-meeting",
    component: "admin/route/trip/ModalMeeting",
  },
  {
    path: "/:company/admin/routes/new/type-tour",
    name: "type-tour",
    component: "admin/route/trip/TypeTrip",
  },
  {
    path: "/:company/admin/routes/new/modal-tour-user",
    name: "modal-tour-user",
    component: "admin/route/trip/ModalTripUser",
  },
  {
    path: "/:company/admin/routes/new/packages",
    name: "packages",
    component: "admin/route/trip/Packages",
  },
  {
    path: "/:company/admin/routes/new/package-prices",
    name: "package-prices",
    component: "admin/route/trip/PackagePrices",
  },
  {
    path: "/:company/admin/routes/new/modal-payment-packages",
    name: "modal-payment-packages",
    component: "admin/route/trip/ModalPaymentPackages",
  },
  {
    path: "/:company/admin/routes/new/modal-booking",
    name: "modal-booking",
    component: "admin/route/trip/ModalBooking",
  },
  {
    path: "/:company/admin/routes/new/modal-payment",
    name: "modal-payment",
    component: "admin/route/trip/ModalPayment",
  },
  {
    path: "/:company/admin/routes/new/prices",
    name: "prices",
    component: "admin/route/trip/Prices",
  },
  {
    path: "/:company/admin/routes/new/comment",
    name: "comment-trip",
    component: "admin/route/trip/Comment",
  },
  {
    path: "/:company/admin/routes/new/successful",
    name: "successful-trip",
    component: "admin/route/trip/SuccessfulTrip",
  },

  {
    path: "/:company/admin/tours/list-tours",
    name: "list-tours",
    component: "admin/route/myTours/listTours",
  },
  {
    path: "/:company/admin/tours/:idTour",
    name: "one-tour",
    component: "admin/route/myTours/PlanTour",
  },
  {
    path: "/:company/admin/tours/:idTour/edit/seats/:number",
    name: "edit-seats-tours",
    component: "admin/route/trip/edit/EditSeats",
  },
  {
    path: "/:company/admin/tours/:idTour/options",
    name: "my-tour",
    meta: "ptivate",
    component: "admin/route/myTours/MyTour",
  },
  {
    path: "/:company/admin/tours/:idTour/deatails",
    name: "one-tour-details",
    component: "admin/route/myTours/PlanTourDetails",
  },
  {
    path: "/:company/admin/tours/history/list",
    name: "history-tours",
    component: "admin/route/myTours/ToursHistory",
  },
  {
    path: "/search/car/:isPackage",
    meta: "both",
    name: "search-car",
    component: "search/SearchCar",
  },
  {
    path: "/search/options",
    meta: "both",
    name: "search-options",
    component: "search/SearchOptions",
  },
  {
    path: "/:company/search/request",
    name: "search-request",
    component: "search/SearchRequest",
  },
  {
    path: "/:company/booking/tour/:idTour/track/:idTrack",
    component: "admin/booking/Booking",
    name: "booking",
  },
  {
    path: "/we/about-us",
    meta: "both",
    component: "we/AboutUs",
    name: "about-us",
  },
  {
    path: "/we/terms",
    meta: "both",
    name: "terms",
    component: "we/Terms",
  },
  {
    path: "/we/privacy",
    meta: "both",
    name: "privacy",
    component: "we/Politics",
  },

  {
    path:
      "/search/origen/:lugar_desde/destino/:lugar_destino/fsalida/:fecha_salida/" +
      "isvuelta/:isvuelta/fvuelta/:fecha_vuelta/adultos/:adultos/manana/:ismanana/tarde/:istarde/noche/:isnoche",
    component: "ResultadoBusqueda",
    name: "search-results",
  },
  {
    path: "/:company/dashboard",
    component: "admin/Dashboard",
    name: "admin-dashboard",
  },
  {
    path: "/:company/admin/schedule/search",
    component: "admin/schedule/SearchSchedule",
    meta: "both",
    name: "schedule-search",
  },
  {
    path: "/:company/admin/tickets",
    name: "admin-tikets",
    component: "admin/ticket/ListTickets",
  },
  {
    path: "/:company/admin/tour/:idTour/ticket/:idTicket/edit",
    name: "admin-edit-tickets",
    component: "admin/ticket/EditTicket",
  },
  {
    path: "/:company/admin/settings/profile",
    name: "admin-settings-profile",
    meta: "both",
    component: "admin/settings/ProfileSettings",
  },
  {
    path: "/:company/admin/settings/in-comments",
    name: "admin-in-comments",
    component: "admin/settings/CommentsInput",
  },
  {
    path: "/:company/admin/settings/out-comments",
    component: "admin/settings/CommentsOutput",
    name: "admin-comments-output",
  },
  {
    path: "/:company/admin/settings/preferences",
    component: "admin/settings/PreferenceSettings",
    name: "prefereces-settings",
  },
  {
    path: "/:company/admin/settings/certifications",
    component: "admin/settings/CertificationsSettings",
    name: "certifications-settings",
  },
  {
    path: "/:company/admin/settings/account",
    component: "admin/settings/AccountSettings",
    name: "account-settings",
  },
  {
    path: "/timeout",
    component: "Timeout",
    mane: "timeout",
  },
  {
    path: "/account/signup",
    meta: "public",
    name: "signup",
    component: "account/Signup",
  },
  {
    path: "/account/modal-user",
    name: "modalUserApp",
    component: "account/ModalUser",
  },
  {
    path: "/account/change-modal-user",
    name: "changeModalUserApp",
    component: "account/ChangeModalUser",
  },
  {
    path: "/account/login",
    meta: "public",
    name: "login",
    component: "account/Login",
  },
  {
    path: "/account/reset-password",
    meta: "public",
    name: "reset-password",
    component: "account/ResetPassword",
  },
  {
    path: "/account/reset",
    meta: "public",
    name: "reset",
    component: "account/ConfirmReset",
  },
  {
    path: "/account/invite",
    meta: "public",
    name: "account-invite",
    component: "account/ChangePasswordGuest",
  },
  {
    path: "/:company/admin/shipment/:idTour/:idTrack",
    name: "new-shipment",
    component: "admin/shipment/NewShipment",
  },
  {
    path: "/:company/admin/shipments",
    name: "list-shipments",
    component: "admin/shipment/ListShipment",
  },
  {
    path: "*",
    meta: "both",
    name: "404",
    //component: "NotFound",
    component: "Home",
  },
  //////////////////////DOCS/////////////////////

  //////////////////////////////////////////////
];

const routes = routerOptions.map((route) => {
  return {
    ...route,
    component: () =>
      import(/* webpackPrefetch: true */ `@/components/${route.component}.vue`),
    // component: () => import(`/* webpackChunkName: ${route.name} */ @/components/${route.component}.vue`)
  };
});

// let domain = localStorage.getItem('domain') !=null ? ('/' + localStorage.getItem('domain')): 'nada';

const routerElement = new Router({
  // export default new Router({
  routes,
  base: "/",
  mode: "history",
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition && to.name !== from.name) {
      return new Promise((resolve) => {
        routerElement.app.$root.$once("scrollBeforeEnter", () => {
          let name = to.name;
          if (name !== "home") {
            routerElement.app.$root.$nextTick(() => resolve(savedPosition));
          }
        });
        routerElement.app.$root.$once("scrollAfterLoadData", () => {
          routerElement.app.$root.$nextTick(() => resolve(savedPosition));
        });
      });
    }
  },
  // scrollBehavior(to, from, savedPosition) {
  //   if (savedPosition) {
  //     // savedPosition is only available for popstate navigations.
  //     return savedPosition
  //   } else {
  //     const position = {}

  //     // scroll to anchor by returning the selector
  //     if (to.hash) {
  //       position.selector = to.hash

  //       // specify offset of the element
  //       if (to.hash === '#anchor2') {
  //         position.offset = { y: 100 }
  //       }

  //       // bypass #1number check
  //       if (/^#\d/.test(to.hash) || document.querySelector(to.hash)) {
  //         return position
  //       }

  //       // if the returned position is falsy or an empty object,
  //       // will retain current scroll position.
  //       return false
  //     }

  //     return new Promise(resolve => {
  //       // check if any matched route config has meta that requires scrolling to top
  //       // if (to.matched.some(m => m.meta.scrollToTop)) {
  //       //   // coords will be used if no selector is provided,
  //       //   // or if the selector didn't match any element.
  //       //   position.x = 0
  //       //   position.y = 0
  //       // }

  //       // wait for the out transition to complete (if necessary)
  //        routerElement.app.$root.$once('scrollBeforeEnter', () => {
  //         // if the resolved position is falsy or an empty object,
  //         // will retain current scroll position.
  //         routerElement.app.$root.$nextTick(() => resolve(position))
  //       })
  //     })
  //   }
  // }
});

export default routerElement;
