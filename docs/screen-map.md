# Screen and workflow map

This document describes the original implementation through static source review. “Observed” means a read, write, or transition was traced in the reviewed code; it does not mean the application was executed. A schema field without an identified consumer is not automatically obsolete. Future behavior specifications and improvements belong to a separate modernization stage.

This is a source-based navigation inventory, not a screenshot gallery. No application screenshots are manufactured from logos, illustrations, or placeholder screens. Router declarations may include inherited or unavailable components.

| Route declaration | Component | Source file present |
| --- | --- | --- |
| `/` | `src/components/Home.vue` | Yes |
| `/:company/admin/request/tours` | `src/components/RequestTours.vue` | Yes |
| `/options-access` | `src/components/OptionsDownload.vue` | Yes |
| `/we/more` | `src/components/MoreApp.vue` | Yes |
| `/we/donate` | `src/components/we/Donate.vue` | Yes |
| `/we/donate/thank-you` | `src/components/we/ThankYou.vue` | Yes |
| `/:domain` | `src/components/search/schedule/SearchSchedule.vue` | Yes |
| `/:company/admin/evaluate/:idMessage` | `src/components/admin/evaluate/Evaluate.vue` | Yes |
| `/:company/admin/settings/certifications/phone` | `src/components/account/ValidPhone.vue` | Yes |
| `/:company/admin/successful/:type` | `src/components/admin/notify/Successful.vue` | Yes |
| `/:company/admin/messages/list` | `src/components/admin/messages/ListMessages.vue` | Yes |
| `/:company/admin/messages/notification/:idMessage` | `src/components/admin/messages/Notification.vue` | Yes |
| `/:company/admin/messages/chat/:idMessage` | `src/components/admin/messages/Chat.vue` | Yes |
| `/booking/find/:idBooking/:idMessage` | `src/components/ticket/Tickets.vue` | Yes |
| `/booking/find/:idBooking` | `src/components/ticket/Tickets.vue` | Yes |
| `/user/profile/:idCompany` | `src/components/profile/PublicProfile.vue` | Yes |
| `/user/profile/:idCompany/reviews` | `src/components/profile/Reviews.vue` | Yes |
| `/booking/tour/:idTour/track/:idTrack/:totalPassangers` | `src/components/booking/Booking.vue` | Yes |
| `/booking/tour/:idTour/track/:idTrack/:totalBox/:totalFolder` | `src/components/booking/BookingPackages.vue` | Yes |
| `/search/trip/info/:idTour/track/:idTrack/:totalBox/:totalFolder` | `src/components/booking/InfoTrip.vue` | Yes |
| `/search/trip/info/:idTour/track/:idTrack/:totalPassangers` | `src/components/booking/InfoTrip.vue` | Yes |
| `/offer/trip/passenger/:idTour/track/:idTrack/:totalPassangers` | `src/components/offer/OfferTrip.vue` | Yes |
| `/offer/trip/package/:idTour/track/:idTrack/:totalBox/:totalFolder` | `src/components/offer/OfferTrip.vue` | Yes |
| `/search/chat/trip/info/:idTour/track/:idTrack/:totalPassangers` | `src/components/booking/InfoTrip.vue` | Yes |
| `/:company/admin/routes/new/departure` | `src/components/admin/route/trip/Departure.vue` | Yes |
| `/:company/admin/routes/new/departure/meeting` | `src/components/admin/route/trip/DepartureMeeting.vue` | Yes |
| `/:company/admin/routes/new/arrival` | `src/components/admin/route/trip/Arrival.vue` | Yes |
| `/:company/admin/routes/new/arrival/meeting` | `src/components/admin/route/trip/ArrivalMeeting.vue` | Yes |
| `/:company/admin/routes/new/stopover` | `src/components/admin/route/trip/ListStopOvers.vue` | Yes |
| `/:company/admin/routes/new/stopover/add` | `src/components/admin/route/trip/StopOverAdd.vue` | Yes |
| `/:company/admin/routes/new/stopover/meeting/:idStopOver` | `src/components/admin/route/trip/StopOverMeeting.vue` | Yes |
| `/:company/admin/routes/new/plan` | `src/components/admin/route/trip/PlanRoute.vue` | Yes |
| `/:company/admin/routes/new/plan/:idStop` | `src/components/admin/route/trip/StopInRoute.vue` | Yes |
| `/:company/admin/routes/new/departure-date` | `src/components/admin/route/trip/DepartureDate.vue` | Yes |
| `/:company/admin/routes/new/departure-time` | `src/components/admin/route/trip/DepartureTime.vue` | Yes |
| `/:company/admin/routes/new/seats` | `src/components/admin/route/trip/Seats.vue` | Yes |
| `/:company/admin/routes/new/modal-tour` | `src/components/admin/route/trip/ModalTrip.vue` | Yes |
| `/:company/admin/routes/new/modal-meeting` | `src/components/admin/route/trip/ModalMeeting.vue` | Yes |
| `/:company/admin/routes/new/type-tour` | `src/components/admin/route/trip/TypeTrip.vue` | Yes |
| `/:company/admin/routes/new/modal-tour-user` | `src/components/admin/route/trip/ModalTripUser.vue` | Yes |
| `/:company/admin/routes/new/packages` | `src/components/admin/route/trip/Packages.vue` | Yes |
| `/:company/admin/routes/new/package-prices` | `src/components/admin/route/trip/PackagePrices.vue` | Yes |
| `/:company/admin/routes/new/modal-payment-packages` | `src/components/admin/route/trip/ModalPaymentPackages.vue` | Yes |
| `/:company/admin/routes/new/modal-booking` | `src/components/admin/route/trip/ModalBooking.vue` | Yes |
| `/:company/admin/routes/new/modal-payment` | `src/components/admin/route/trip/ModalPayment.vue` | Yes |
| `/:company/admin/routes/new/prices` | `src/components/admin/route/trip/Prices.vue` | Yes |
| `/:company/admin/routes/new/comment` | `src/components/admin/route/trip/Comment.vue` | Yes |
| `/:company/admin/routes/new/successful` | `src/components/admin/route/trip/SuccessfulTrip.vue` | Yes |
| `/:company/admin/tours/list-tours` | `src/components/admin/route/myTours/listTours.vue` | Yes |
| `/:company/admin/tours/:idTour` | `src/components/admin/route/myTours/PlanTour.vue` | Yes |
| `/:company/admin/tours/:idTour/edit/seats/:number` | `src/components/admin/route/trip/edit/EditSeats.vue` | Yes |
| `/:company/admin/tours/:idTour/options` | `src/components/admin/route/myTours/MyTour.vue` | Yes |
| `/:company/admin/tours/:idTour/deatails` | `src/components/admin/route/myTours/PlanTourDetails.vue` | No; historical declaration requires scope review |
| `/:company/admin/tours/history/list` | `src/components/admin/route/myTours/ToursHistory.vue` | Yes |
| `/search/car/:isPackage` | `src/components/search/SearchCar.vue` | Yes |
| `/search/options` | `src/components/search/SearchOptions.vue` | Yes |
| `/:company/search/request` | `src/components/search/SearchRequest.vue` | Yes |
| `/:company/booking/tour/:idTour/track/:idTrack` | `src/components/admin/booking/Booking.vue` | No; historical declaration requires scope review |
| `/we/about-us` | `src/components/we/AboutUs.vue` | Yes |
| `/we/terms` | `src/components/we/Terms.vue` | Yes |
| `/we/privacy` | `src/components/we/Politics.vue` | Yes |
| `/search/origen/:lugar_desde/destino/:lugar_destino/fsalida/:fecha_salida/` | `src/components/ResultadoBusqueda.vue` | No; historical declaration requires scope review |
| `/:company/dashboard` | `src/components/admin/Dashboard.vue` | Yes |
| `/:company/admin/schedule/search` | `src/components/admin/schedule/SearchSchedule.vue` | No; historical declaration requires scope review |
| `/:company/admin/tickets` | `src/components/admin/ticket/ListTickets.vue` | No; historical declaration requires scope review |
| `/:company/admin/tour/:idTour/ticket/:idTicket/edit` | `src/components/admin/ticket/EditTicket.vue` | No; historical declaration requires scope review |
| `/:company/admin/settings/profile` | `src/components/admin/settings/ProfileSettings.vue` | Yes |
| `/:company/admin/settings/in-comments` | `src/components/admin/settings/CommentsInput.vue` | Yes |
| `/:company/admin/settings/out-comments` | `src/components/admin/settings/CommentsOutput.vue` | Yes |
| `/:company/admin/settings/preferences` | `src/components/admin/settings/PreferenceSettings.vue` | Yes |
| `/:company/admin/settings/certifications` | `src/components/admin/settings/CertificationsSettings.vue` | Yes |
| `/:company/admin/settings/account` | `src/components/admin/settings/AccountSettings.vue` | Yes |
| `/timeout` | `src/components/Timeout.vue` | Yes |
| `/account/signup` | `src/components/account/Signup.vue` | Yes |
| `/account/modal-user` | `src/components/account/ModalUser.vue` | Yes |
| `/account/change-modal-user` | `src/components/account/ChangeModalUser.vue` | Yes |
| `/account/login` | `src/components/account/Login.vue` | Yes |
| `/account/reset-password` | `src/components/account/ResetPassword.vue` | Yes |
| `/account/reset` | `src/components/account/ConfirmReset.vue` | Yes |
| `/account/invite` | `src/components/account/ChangePasswordGuest.vue` | Yes |
| `/:company/admin/shipment/:idTour/:idTrack` | `src/components/admin/shipment/NewShipment.vue` | No; historical declaration requires scope review |
| `/:company/admin/shipments` | `src/components/admin/shipment/ListShipment.vue` | No; historical declaration requires scope review |
| `*` | `src/components/Home.vue` | Yes |
