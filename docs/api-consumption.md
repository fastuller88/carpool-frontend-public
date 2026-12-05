# Frontend API consumption

This document describes the original implementation through static source review. “Observed” means a read, write, or transition was traced in the reviewed code; it does not mean the application was executed. A schema field without an identified consumer is not automatically obsolete. Future behavior specifications and improvements belong to a separate modernization stage.

## Reading this inventory

Calls include literal and pattern-based destinations. Dynamic search and certification destinations were resolved manually. External integrations and unmatched calls are listed separately; unmatched does not mean the user-facing flow necessarily executes a broken request.

| Frontend location | Method | Backend operation(s) |
| --- | --- | --- |
| [src/store.js:92](../src/store.js) | POST | `/lomodeboa/user` |
| [src/store.js:158](../src/store.js) | GET | `/lomodeboa/user/auth/:email/:password/:registrationToken` |
| [src/store.js:206](../src/store.js) | GET | `/lomodeboa/admin/company/:id` |
| [src/store.js:257](../src/store.js) | POST | `/lomodeboa/setstatusmessages` |
| [src/store.js:310](../src/store.js) | GET | `/lomodeboa/user/logout/:token/:registrationToken` |
| [src/store.js:328](../src/store.js) | GET | `/lomodeboa/user/logout/:token/:registrationToken` |
| [src/store.js:349](../src/store.js) | GET | `/lomodeboa/user/token/:token/:registrationToken` |
| [src/store.js:380](../src/store.js) | GET | `/lomodeboa/admin/company/:id` |
| [src/store.js:586](../src/store.js) | GET | `/lomodeboa/user/logout/:token/:registrationToken` |
| [src/components/ModalUserChange.vue:41](../src/components/ModalUserChange.vue) | POST | `/lomodeboa/modaluser` |
| [src/components/MyNextConfirmTrip.vue:106](../src/components/MyNextConfirmTrip.vue) | POST | `/lomodeboa/tour/nextbookedtour` |
| [src/components/MainDriver.vue:217](../src/components/MainDriver.vue) | POST | `/lomodeboa/usermessages` |
| [src/components/MainDriver.vue:330](../src/components/MainDriver.vue) | POST | `/lomodeboa/global/all/tracks` |
| [src/components/RequestTours.vue:70](../src/components/RequestTours.vue) | POST | `/lomodeboa/global/all/tracks` |
| [src/components/NextDepartures.vue:62](../src/components/NextDepartures.vue) | POST | `/lomodeboa/global/all/tracks` |
| [src/components/offer/OfferTrip.vue:313](../src/components/offer/OfferTrip.vue) | POST | `/lomodeboa/schedule/find/tours/getone` |
| [src/components/offer/OfferTrip.vue:420](../src/components/offer/OfferTrip.vue) | POST | `/lomodeboa/offer/match` |
| [src/components/offer/OfferTrip.vue:469](../src/components/offer/OfferTrip.vue) | POST | `/lomodeboa/newoffer` |
| [src/components/offer/OfferTrip.vue:508](../src/components/offer/OfferTrip.vue) | POST | `/lomodeboa/external/checkoverlapbooking` |
| [src/components/offer/OfferTrip.vue:537](../src/components/offer/OfferTrip.vue) | POST | `/lomodeboa/admin/tickets/find` |
| [src/components/booking/BookingPackages.vue:805](../src/components/booking/BookingPackages.vue) | GET | `/lomodeboa/admin/tour/reload/packages/:idTour/:tramo/:idUser/:code` |
| [src/components/booking/BookingPackages.vue:955](../src/components/booking/BookingPackages.vue) | POST | `/lomodeboa/external/booking` |
| [src/components/booking/BookingPackages.vue:1042](../src/components/booking/BookingPackages.vue) | GET | `/lomodeboa/admin/tour/packages/:idTour/:tramo/:idUser/:code/:global` |
| [src/components/booking/BookingPackages.vue:1132](../src/components/booking/BookingPackages.vue) | GET | `/lomodeboa/admin/tour/packages/:idTour/:tramo/:idUser/:code/:global` |
| [src/components/booking/BookingPackages.vue:1211](../src/components/booking/BookingPackages.vue) | POST | `/lomodeboa/admin/box/booking` |
| [src/components/booking/BookingPackages.vue:1229](../src/components/booking/BookingPackages.vue) | POST | `/lomodeboa/admin/folder/booking` |
| [src/components/booking/BookingPackages.vue:1399](../src/components/booking/BookingPackages.vue) | GET | `/lomodeboa/admin/company/:id` |
| [src/components/booking/InfoTrip.vue:284](../src/components/booking/InfoTrip.vue) | POST | `/lomodeboa/schedule/find/tours/getone` |
| [src/components/booking/InfoTrip.vue:341](../src/components/booking/InfoTrip.vue) | POST | `/lomodeboa/external/checkoverlapbooking` |
| [src/components/booking/Booking.vue:716](../src/components/booking/Booking.vue) | GET | `/lomodeboa/admin/tour/reload/seats/:idTour/:tramo/:idUser/:code` |
| [src/components/booking/Booking.vue:856](../src/components/booking/Booking.vue) | POST | `/lomodeboa/external/booking` |
| [src/components/booking/Booking.vue:936](../src/components/booking/Booking.vue) | GET | `/lomodeboa/admin/tour/seats/:idTour/:tramo/:idUser/:code/:global` |
| [src/components/booking/Booking.vue:1035](../src/components/booking/Booking.vue) | GET | `/lomodeboa/admin/tour/seats/:idTour/:tramo/:idUser/:code/:global` |
| [src/components/booking/Booking.vue:1092](../src/components/booking/Booking.vue) | POST | `/lomodeboa/admin/seat/booking` |
| [src/components/booking/Booking.vue:1215](../src/components/booking/Booking.vue) | GET | `/lomodeboa/admin/company/:id` |
| [src/components/booking/SummaryPricesTrip.vue:272](../src/components/booking/SummaryPricesTrip.vue) | GET | `/lomodeboa/admin/settings` |
| [src/components/admin/Dashboard.vue:459](../src/components/admin/Dashboard.vue) | POST | `/lomodeboa/phonevalidation` |
| [src/components/admin/Dashboard.vue:579](../src/components/admin/Dashboard.vue) | POST | `/lomodeboa/usermessages` |
| [src/components/admin/settings/RegionSettings.vue:158](../src/components/admin/settings/RegionSettings.vue) | GET | `/lomodeboa/user/auth/domain/name/:domain` |
| [src/components/admin/settings/RegionSettings.vue:269](../src/components/admin/settings/RegionSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/RegionSettings.vue:289](../src/components/admin/settings/RegionSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/RegionSettings.vue:300](../src/components/admin/settings/RegionSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/RegionSettings.vue:320](../src/components/admin/settings/RegionSettings.vue) | GET | `/lomodeboa/admin/company/:id` |
| [src/components/admin/settings/CommentsOutput.vue:170](../src/components/admin/settings/CommentsOutput.vue) | POST | `/lomodeboa/doneratings` |
| [src/components/admin/settings/CommentsOutput.vue:195](../src/components/admin/settings/CommentsOutput.vue) | GET | `/lomodeboa/profile/:idCompany` |
| [src/components/admin/settings/PreferenceSettings.vue:274](../src/components/admin/settings/PreferenceSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/PreferenceSettings.vue:289](../src/components/admin/settings/PreferenceSettings.vue) | GET | `/lomodeboa/admin/company/:id` |
| [src/components/admin/settings/CertificationsSettings.vue:385](../src/components/admin/settings/CertificationsSettings.vue) | POST | `/lomodeboa/phonevalidation` |
| [src/components/admin/settings/CertificationsSettings.vue:414](../src/components/admin/settings/CertificationsSettings.vue) | POST | `/lomodeboa/phonevalidation` |
| [src/components/admin/settings/CertificationsSettings.vue:493](../src/components/admin/settings/CertificationsSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/CertificationsSettings.vue:553](../src/components/admin/settings/CertificationsSettings.vue) | POST | `/lomodeboa/licensevalidationrequest`<br>`/lomodeboa/identificationvalidationrequest` |
| [src/components/admin/settings/CertificationsSettings.vue:567](../src/components/admin/settings/CertificationsSettings.vue) | POST | `/lomodeboa/phonemanualvalidatiorequest` |
| [src/components/admin/settings/CertificationsSettings.vue:583](../src/components/admin/settings/CertificationsSettings.vue) | POST | `/lomodeboa/emailvalidationrequest` |
| [src/components/admin/settings/CertificationsSettings.vue:597](../src/components/admin/settings/CertificationsSettings.vue) | GET | `/lomodeboa/admin/company/:id` |
| [src/components/admin/settings/AccountSettings.vue:159](../src/components/admin/settings/AccountSettings.vue) | POST | `/lomodeboa/admin/account/delete` |
| [src/components/admin/settings/PayoutSettings.vue:157](../src/components/admin/settings/PayoutSettings.vue) | GET | `/lomodeboa/user/auth/domain/name/:domain` |
| [src/components/admin/settings/PayoutSettings.vue:226](../src/components/admin/settings/PayoutSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/PayoutSettings.vue:239](../src/components/admin/settings/PayoutSettings.vue) | GET | `/lomodeboa/admin/company/:id` |
| [src/components/admin/settings/ProfileSettings.vue:274](../src/components/admin/settings/ProfileSettings.vue) | GET | `/lomodeboa/user/auth/:email` |
| [src/components/admin/settings/ProfileSettings.vue:415](../src/components/admin/settings/ProfileSettings.vue) | POST | `/lomodeboa/upload` |
| [src/components/admin/settings/ProfileSettings.vue:549](../src/components/admin/settings/ProfileSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/ProfileSettings.vue:573](../src/components/admin/settings/ProfileSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/ProfileSettings.vue:585](../src/components/admin/settings/ProfileSettings.vue) | POST | `/lomodeboa/admin/company` |
| [src/components/admin/settings/ProfileSettings.vue:631](../src/components/admin/settings/ProfileSettings.vue) | GET | `/lomodeboa/admin/company/:id` |
| [src/components/admin/settings/CommentsInput.vue:230](../src/components/admin/settings/CommentsInput.vue) | POST | `/lomodeboa/receivedratings` |
| [src/components/admin/settings/CommentsInput.vue:244](../src/components/admin/settings/CommentsInput.vue) | GET | `/lomodeboa/profile/:idCompany` |
| [src/components/admin/settings/CommentsInput.vue:255](../src/components/admin/settings/CommentsInput.vue) | POST | `/lomodeboa/message` |
| [src/components/admin/messages/ListMessages.vue:110](../src/components/admin/messages/ListMessages.vue) | POST | `/lomodeboa/usermessages` |
| [src/components/admin/messages/Chat.vue:356](../src/components/admin/messages/Chat.vue) | POST | `/lomodeboa/message` |
| [src/components/admin/messages/Chat.vue:452](../src/components/admin/messages/Chat.vue) | POST | `/lomodeboa/updatechat` |
| [src/components/admin/messages/Notification.vue:551](../src/components/admin/messages/Notification.vue) | POST | `/lomodeboa/schedule/find/tours/getone` |
| [src/components/admin/messages/Notification.vue:566](../src/components/admin/messages/Notification.vue) | POST | `/lomodeboa/rejectoffer` |
| [src/components/admin/messages/Notification.vue:581](../src/components/admin/messages/Notification.vue) | GET | `/lomodeboa/external/booking/find/:idBooking` |
| [src/components/admin/messages/Notification.vue:631](../src/components/admin/messages/Notification.vue) | POST | `/lomodeboa/external/checkreqstatusbooking` |
| [src/components/admin/messages/Notification.vue:655](../src/components/admin/messages/Notification.vue) | POST | `/lomodeboa/tourofferstatus` |
| [src/components/admin/messages/Notification.vue:683](../src/components/admin/messages/Notification.vue) | POST | `/lomodeboa/external/responserequestbooking` |
| [src/components/admin/messages/Notification.vue:841](../src/components/admin/messages/Notification.vue) | POST | `/lomodeboa/message` |
| [src/components/admin/route/myTours/PlanTour.vue:189](../src/components/admin/route/myTours/PlanTour.vue) | POST | `/lomodeboa/schedule/find/tours/getone` |
| [src/components/admin/route/myTours/ToursHistory.vue:116](../src/components/admin/route/myTours/ToursHistory.vue) | POST | `/lomodeboa/schedule/find/tours/filter` |
| [src/components/admin/route/myTours/MyNextPlanTour.vue:240](../src/components/admin/route/myTours/MyNextPlanTour.vue) | POST | `/lomodeboa/schedule/find/tours/getone/next` |
| [src/components/admin/route/myTours/MyTour.vue:234](../src/components/admin/route/myTours/MyTour.vue) | POST | `/lomodeboa/schedule/find/tours/getone` |
| [src/components/admin/route/myTours/MyTour.vue:293](../src/components/admin/route/myTours/MyTour.vue) | POST | `/lomodeboa/canceltour` |
| [src/components/admin/route/myTours/listTours.vue:159](../src/components/admin/route/myTours/listTours.vue) | POST | `/lomodeboa/schedule/find/tours/filter` |
| [src/components/admin/route/trip/Comment.vue:524](../src/components/admin/route/trip/Comment.vue) | POST | `/lomodeboa/admin/timetable/tour/one/insert` |
| [src/components/admin/route/trip/Comment.vue:559](../src/components/admin/route/trip/Comment.vue) | GET | `/lomodeboa/admin/company/:id` |
| [src/components/admin/route/trip/Comment.vue:573](../src/components/admin/route/trip/Comment.vue) | GET | `/lomodeboa/admin/timetable/find/:companyId` |
| [src/components/admin/route/trip/Prices.vue:377](../src/components/admin/route/trip/Prices.vue) | GET | `/lomodeboa/admin/settings` |
| [src/components/admin/route/trip/PackagePrices.vue:146](../src/components/admin/route/trip/PackagePrices.vue) | GET | `/lomodeboa/admin/settings` |
| [src/components/admin/route/trip/edit/EditSeats.vue:125](../src/components/admin/route/trip/edit/EditSeats.vue) | POST | `/lomodeboa/admin/seats/update` |
| [src/components/admin/evaluate/Evaluate.vue:243](../src/components/admin/evaluate/Evaluate.vue) | POST | `/lomodeboa/isdone` |
| [src/components/admin/evaluate/Evaluate.vue:276](../src/components/admin/evaluate/Evaluate.vue) | POST | `/lomodeboa/rating` |
| [src/components/admin/evaluate/Evaluate.vue:327](../src/components/admin/evaluate/Evaluate.vue) | POST | `/lomodeboa/message` |
| [src/components/we/ThankYou.vue:196](../src/components/we/ThankYou.vue) | POST | `/lomodeboa/newdonate` |
| [src/components/search/SearchMain.vue:350](../src/components/search/SearchMain.vue) | GET | `/lomodeboa/places` |
| [src/components/search/SearchGeneral.vue:385](../src/components/search/SearchGeneral.vue) | GET | `/lomodeboa/places` |
| [src/components/search/schedule/SearchSchedule.vue:1019](../src/components/search/schedule/SearchSchedule.vue) | POST | `/lomodeboa/schedule/packages/find`<br>`/lomodeboa/schedule/find` |
| [src/components/profile/PublicProfile.vue:231](../src/components/profile/PublicProfile.vue) | GET | `/lomodeboa/profile/:idCompany` |
| [src/components/profile/Reviews.vue:206](../src/components/profile/Reviews.vue) | POST | `/lomodeboa/receivedratings` |
| [src/components/profile/Reviews.vue:223](../src/components/profile/Reviews.vue) | GET | `/lomodeboa/profile/:idCompany` |
| [src/components/myComponents/ListButtonsWriteTo.vue:78](../src/components/myComponents/ListButtonsWriteTo.vue) | POST | `/lomodeboa/writeto` |
| [src/components/ticket/Tickets.vue:447](../src/components/ticket/Tickets.vue) | POST | `/lomodeboa/cancelbooking` |
| [src/components/ticket/Tickets.vue:474](../src/components/ticket/Tickets.vue) | POST | `/lomodeboa/message` |
| [src/components/ticket/Tickets.vue:502](../src/components/ticket/Tickets.vue) | GET | `/lomodeboa/external/booking/find/:idBooking` |
| [src/components/account/ModalUser.vue:118](../src/components/account/ModalUser.vue) | POST | `/lomodeboa/modaluser` |
| [src/components/account/Login.vue:366](../src/components/account/Login.vue) | POST | `/lomodeboa/loginfb` |
| [src/components/account/ChangePasswordGuest.vue:101](../src/components/account/ChangePasswordGuest.vue) | POST | `/lomodeboa/user/auth/reset` |
| [src/components/account/ResetPassword.vue:78](../src/components/account/ResetPassword.vue) | GET | `/lomodeboa/user/auth/reset_password/:email` |
| [src/components/account/ValidPhone.vue:105](../src/components/account/ValidPhone.vue) | POST | `/lomodeboa/phonevalidation` |
| [src/components/account/ValidPhone.vue:139](../src/components/account/ValidPhone.vue) | POST | `/lomodeboa/phonevalresponse` |
| [src/components/account/Signup.vue:898](../src/components/account/Signup.vue) | GET | `/lomodeboa/user/checkIdetificationDocument/:idetificationDocument` |
| [src/components/account/Signup.vue:925](../src/components/account/Signup.vue) | GET | `/lomodeboa/user/auth/:email` |
| [src/components/account/Signup.vue:981](../src/components/account/Signup.vue) | GET | `/lomodeboa/user/auth/domain/name/:domain` |
| [src/components/account/ConfirmReset.vue:104](../src/components/account/ConfirmReset.vue) | POST | `/lomodeboa/user/auth/reset` |
| [src/worker/main.js:67](../src/worker/main.js) | POST | `/lomodeboa/subscribe` |

## External and unresolved destinations

Map/route services, PayPhone donation preparation/confirmation, and country lookup calls do not map to Express routes. Other unmatched expressions require a separate reachability review. In particular, `getPaymentMethods` contains a legacy destination but no invocation of that method was identified within the reviewed booking screens.

The final reservation also causes backend-to-backend HTTP calls to passenger/parcel registration endpoints. These are not direct frontend consumers and should not be omitted from the architecture simply because they are absent from this table.
