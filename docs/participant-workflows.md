# Participant workflows

## Driver: publish a journey

The assistant moves through departure and arrival locations, meeting points, optional intermediate stops, route planning, date/time, capacity, modality, booking preferences, pricing, and a final comment/confirmation screen.

The final screen is significant: it does not merely forward form fields. It builds route combinations, structures segment prices, constructs the default capacity unit, and submits a journey through `admin/timetable/tour/one/insert`.

| Stage | Product decision | Data carried forward |
| --- | --- | --- |
| Departure / arrival | Where the trip starts and ends. | Location and route context. |
| Meeting points | Where participants actually meet. | Meeting arrangement and selected locations. |
| Stopovers | Which intermediate places can participate in the itinerary. | Ordered stops used to derive segments. |
| Date / time | When the journey departs. | Journey date and departure time. |
| Places / packages | What capacity is offered. | Passenger places and/or parcel capacity. |
| Modality | Ride, parcel, mixed, or request-oriented flow. | Modality strings used by backend searches. |
| Booking preference | Automatic acceptance or driver response. | `automaticBooking`. |
| Prices / comment | Contributions and participant-facing description. | Track price structures and journey comment. |

## Traveler: discover and reserve

A traveler selects departure, destination, date, and the number of required places. Search returns journey segments. The interface applies display filters and exposes the selected trip's details and available capacity.

The booking screen requests availability for the selected journey/track, selects places, and collects passenger information. It submits temporary selections before sending the final booking payload. For an automatic booking, the result can become valid immediately; otherwise the traveler waits for the driver's response.

## Traveler: publish a request

A participant can publish a travel need instead of choosing an existing offer. A driver can find a matching request and propose a journey. The proposal context includes both the requested and offered trip, allowing the notification to explain the proposed match.

Offer matching and reservation acceptance are separate steps. Do not infer that a proposal alone has reserved capacity.

## Sender: reserve parcel capacity

The parcel flow requests box and/or document-envelope capacity. It has a dedicated booking screen and uses the package-search endpoint rather than the passenger-search endpoint. The unit being reserved and the related details differ from those of a passenger seat.

## Driver: respond to a request

Notifications provide context and actions for a pending booking. The interface checks current booking/request information and submits the response to `external/responserequestbooking`. The backend then updates the corresponding documents and sends notifications.

## Participants: coordinate and evaluate

Chat lets participants exchange messages in the context of their interaction. Booking notifications and live availability updates are related but separate experiences. After the journey-related interaction, evaluation screens submit participant and driver ratings, which contribute to reputation.

Profiles also expose preferences such as smoking, pets, music, and conversation, as well as verification-related information. These support decision-making between participants rather than bus-company administration.

## Cancellation

The interface exposes booking and trip management actions. A cancellation is submitted as an API operation and changes backend state; removing a card or receiving a socket message is not the cancellation itself. The backend records participant history and notifies the other party.

## Sources

[Comment.vue](../src/components/admin/route/trip/Comment.vue) · [SearchSchedule.vue](../src/components/search/schedule/SearchSchedule.vue) · [Booking.vue](../src/components/booking/Booking.vue) · [BookingPackages.vue](../src/components/booking/BookingPackages.vue) · [OfferTrip.vue](../src/components/offer/OfferTrip.vue) · [Notification.vue](../src/components/admin/messages/Notification.vue)

This document describes the original implementation through static source review. “Observed” means a read, write, or transition was traced in the reviewed code; it does not mean the application was executed. A schema field without an identified consumer is not automatically obsolete. Future behavior specifications and improvements belong to a separate modernization stage.
